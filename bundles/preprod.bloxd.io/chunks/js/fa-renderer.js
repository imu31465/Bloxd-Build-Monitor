/*! For license information please see i61msn.fa-renderer.9e788b65.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  8861: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      FontAwesomeIcon: () => hP
    });
    var AP = RP(8853),
      fP = RP(7046),
      sP = RP.n(fP),
      SP = RP(71);

    function GP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function lP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != typeof PP || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != typeof AP) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == typeof JP ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function wP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function IP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? wP(Object(RP), !0).forEach((function(JP) {
          lP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : wP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function gP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || yP(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jP(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return GP(PP)
      }(PP) || function(PP) {
        if ("undefined" != typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || yP(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vP(PP) {
      return vP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, vP(PP)
    }

    function yP(PP, JP) {
      if (PP) {
        if ("string" == typeof PP) return GP(PP, JP);
        var RP = {}.toString.call(PP).slice(8, -1);
        return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? GP(PP, JP) : void 0
      }
    }
    var zP;
    try {
      var pP = RP(8867);
      zP = pP.version
    } catch (YP) {
      zP = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function xP(PP) {
      var JP = PP.beat,
        RP = PP.fade,
        AP = PP.beatFade,
        fP = PP.bounce,
        sP = PP.shake,
        SP = PP.flash,
        GP = PP.spin,
        wP = PP.spinPulse,
        IP = PP.spinReverse,
        jP = PP.pulse,
        vP = PP.fixedWidth,
        yP = PP.inverse,
        pP = PP.border,
        xP = PP.listItem,
        LP = PP.flip,
        HP = PP.size,
        ZP = PP.rotation,
        nP = PP.pull,
        DP = PP.swapOpacity,
        TP = PP.rotateBy,
        hP = PP.widthAuto,
        aP = function(PP, JP) {
          for (var RP = gP(PP.split("-"), 2), AP = RP[0], fP = RP[1], sP = gP(JP.split("-"), 2), SP = sP[0], GP = sP[1], lP = AP.split("."), wP = SP.split("."), IP = 0; IP < Math.max(lP.length, wP.length); IP++) {
            var jP = lP[IP] || "0",
              vP = wP[IP] || "0",
              yP = parseInt(jP, 10),
              zP = parseInt(vP, 10);
            if (yP !== zP) return yP > zP
          }
          for (var pP = 0; pP < Math.max(lP.length, wP.length); pP++) {
            var xP = lP[pP] || "0",
              LP = wP[pP] || "0";
            if (xP !== LP && xP.length !== LP.length) return xP.length < LP.length
          }
          return !(fP && !GP)
        }(zP, "7.0.0"),
        YP = lP(lP(lP(lP(lP(lP({
          "fa-beat": JP,
          "fa-fade": RP,
          "fa-beat-fade": AP,
          "fa-bounce": fP,
          "fa-shake": sP,
          "fa-flash": SP,
          "fa-spin": GP,
          "fa-spin-reverse": IP,
          "fa-spin-pulse": wP,
          "fa-pulse": jP,
          "fa-fw": vP,
          "fa-inverse": yP,
          "fa-border": pP,
          "fa-li": xP,
          "fa-flip": !0 === LP,
          "fa-flip-horizontal": "horizontal" === LP || "both" === LP,
          "fa-flip-vertical": "vertical" === LP || "both" === LP
        }, "fa-".concat(HP), "undefined" !== typeof HP && null !== HP), "fa-rotate-".concat(ZP), "undefined" !== typeof ZP && null !== ZP && 0 !== ZP), "fa-pull-".concat(nP), "undefined" !== typeof nP && null !== nP), "fa-swap-opacity", DP), "fa-rotate-by", aP && TP), "fa-width-auto", aP && hP);
      return Object.keys(YP).map((function(PP) {
        return YP[PP] ? PP : null
      })).filter((function(PP) {
        return PP
      }))
    }

    function LP(PP) {
      return JP = PP, (JP -= 0) === JP ? PP : (PP = PP.replace(/[\-_\s]+(.)?/g, (function(PP, JP) {
        return JP ? JP.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + PP.substr(1);
      var JP
    }
    var HP = ["style"];
    var ZP = !1;
    try {
      ZP = !0
    } catch (YP) {}

    function nP(PP) {
      return PP && "object" === vP(PP) && PP.prefix && PP.iconName && PP.icon ? PP : AP.parse.icon ? AP.parse.icon(PP) : null === PP ? null : PP && "object" === vP(PP) && PP.prefix && PP.iconName ? PP : Array.isArray(PP) && 2 === PP.length ? {
        prefix: PP[0],
        iconName: PP[1]
      } : "string" === typeof PP ? {
        prefix: "fas",
        iconName: PP
      } : void 0
    }

    function DP(PP, JP) {
      return Array.isArray(JP) && JP.length > 0 || !Array.isArray(JP) && JP ? lP({}, PP, JP) : {}
    }
    var TP = {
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
      hP = SP.forwardRef((function(PP, JP) {
        var RP = IP(IP({}, TP), PP),
          fP = RP.icon,
          sP = RP.mask,
          SP = RP.symbol,
          GP = RP.className,
          lP = RP.title,
          wP = RP.titleId,
          gP = RP.maskId,
          vP = nP(fP),
          yP = DP("classes", [].concat(jP(xP(RP)), jP((GP || "").split(" ")))),
          zP = DP("transform", "string" === typeof RP.transform ? AP.parse.transform(RP.transform) : RP.transform),
          pP = DP("mask", nP(sP)),
          LP = (0, AP.icon)(vP, IP(IP(IP(IP({}, yP), zP), pP), {}, {
            symbol: SP,
            title: lP,
            titleId: wP,
            maskId: gP
          }));
        if (!LP) return function() {
          var PP;
          !ZP && console && "function" === typeof console.error && (PP = console).error.apply(PP, arguments)
        }("Could not find icon", vP), null;
        var HP = LP.abstract,
          hP = {
            ref: JP
          };
        return Object.keys(RP).forEach((function(PP) {
          TP.hasOwnProperty(PP) || (hP[PP] = RP[PP])
        })), aP(HP[0], hP)
      }));
    hP.displayName = "FontAwesomeIcon", hP.propTypes = {
      beat: sP().bool,
      border: sP().bool,
      beatFade: sP().bool,
      bounce: sP().bool,
      className: sP().string,
      fade: sP().bool,
      flash: sP().bool,
      mask: sP().oneOfType([sP().object, sP().array, sP().string]),
      maskId: sP().string,
      fixedWidth: sP().bool,
      inverse: sP().bool,
      flip: sP().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: sP().oneOfType([sP().object, sP().array, sP().string]),
      listItem: sP().bool,
      pull: sP().oneOf(["right", "left"]),
      pulse: sP().bool,
      rotation: sP().oneOf([0, 90, 180, 270]),
      rotateBy: sP().bool,
      shake: sP().bool,
      size: sP().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: sP().bool,
      spinPulse: sP().bool,
      spinReverse: sP().bool,
      symbol: sP().oneOfType([sP().bool, sP().string]),
      title: sP().string,
      titleId: sP().string,
      transform: sP().oneOfType([sP().string, sP().object]),
      swapOpacity: sP().bool,
      widthAuto: sP().bool
    };
    var aP = function PP(JP, RP) {
      var AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof RP) return RP;
      var fP = (RP.children || []).map((function(RP) {
          return PP(JP, RP)
        })),
        sP = Object.keys(RP.attributes || {}).reduce((function(PP, JP) {
          var AP = RP.attributes[JP];
          switch (JP) {
            case "class":
              PP.attrs.className = AP, delete RP.attributes.class;
              break;
            case "style":
              PP.attrs.style = AP.split(";").map((function(PP) {
                return PP.trim()
              })).filter((function(PP) {
                return PP
              })).reduce((function(PP, JP) {
                var RP, AP = JP.indexOf(":"),
                  fP = LP(JP.slice(0, AP)),
                  sP = JP.slice(AP + 1).trim();
                return fP.startsWith("webkit") ? PP[(RP = fP, RP.charAt(0).toUpperCase() + RP.slice(1))] = sP : PP[fP] = sP, PP
              }), {});
              break;
            default:
              0 === JP.indexOf("aria-") || 0 === JP.indexOf("data-") ? PP.attrs[JP.toLowerCase()] = AP : PP.attrs[LP(JP)] = AP
          }
          return PP
        }), {
          attrs: {}
        }),
        SP = AP.style,
        GP = void 0 === SP ? {} : SP,
        lP = function(PP, JP) {
          if (null == PP) return {};
          var RP, AP, fP = function(PP, JP) {
            if (null == PP) return {};
            var RP = {};
            for (var AP in PP)
              if ({}.hasOwnProperty.call(PP, AP)) {
                if (-1 !== JP.indexOf(AP)) continue;
                RP[AP] = PP[AP]
              } return RP
          }(PP, JP);
          if (Object.getOwnPropertySymbols) {
            var sP = Object.getOwnPropertySymbols(PP);
            for (AP = 0; AP < sP.length; AP++) RP = sP[AP], -1 === JP.indexOf(RP) && {}.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
          }
          return fP
        }(AP, HP);
      return sP.attrs.style = IP(IP({}, sP.attrs.style), GP), JP.apply(void 0, [RP.tag, IP(IP({}, sP.attrs), lP)].concat(jP(fP)))
    }.bind(null, SP.createElement)
  },
  7052: (PP, JP, RP) => {
    var AP = RP(7059);

    function fP() {}

    function sP() {}
    sP.resetWarningCache = fP, PP.exports = function() {
      function PP(PP, JP, RP, fP, sP, SP) {
        if (SP !== AP) {
          var GP = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw GP.name = "Invariant Violation", GP
        }
      }

      function JP() {
        return PP
      }
      PP.isRequired = PP;
      var RP = {
        array: PP,
        bigint: PP,
        bool: PP,
        func: PP,
        number: PP,
        object: PP,
        string: PP,
        symbol: PP,
        any: PP,
        arrayOf: JP,
        element: PP,
        elementType: PP,
        instanceOf: JP,
        node: PP,
        objectOf: JP,
        oneOf: JP,
        oneOfType: JP,
        shape: JP,
        exact: JP,
        checkPropTypes: sP,
        resetWarningCache: fP
      };
      return RP.PropTypes = RP, RP
    }
  },
  7046: (PP, JP, RP) => {
    PP.exports = RP(7052)()
  },
  7059: PP => {
    PP.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8853: (PP, JP, RP) => {
    function AP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function fP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, gP(AP.key), AP)
      }
    }

    function sP(PP, JP) {
      var RP = "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
      if (!RP) {
        if (Array.isArray(PP) || (RP = vP(PP)) || JP && PP && "number" == typeof PP.length) {
          RP && (PP = RP);
          var AP = 0,
            fP = function() {};
          return {
            s: fP,
            n: function() {
              return AP >= PP.length ? {
                done: !0
              } : {
                done: !1,
                value: PP[AP++]
              }
            },
            e: function(PP) {
              throw PP
            },
            f: fP
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var sP, SP = !0,
        GP = !1;
      return {
        s: function() {
          RP = RP.call(PP)
        },
        n: function() {
          var PP = RP.next();
          return SP = PP.done, PP
        },
        e: function(PP) {
          GP = !0, sP = PP
        },
        f: function() {
          try {
            SP || null == RP.return || RP.return()
          } finally {
            if (GP) throw sP
          }
        }
      }
    }

    function SP(PP, JP, RP) {
      return (JP = gP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function GP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function lP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? GP(Object(RP), !0).forEach((function(JP) {
          SP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : GP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function wP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || vP(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function IP(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return AP(PP)
      }(PP) || function(PP) {
        if ("undefined" != typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || vP(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gP(PP) {
      var JP = function(PP, JP) {
        if ("object" != typeof PP || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != typeof AP) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == typeof JP ? JP : JP + ""
    }

    function jP(PP) {
      return jP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, jP(PP)
    }

    function vP(PP, JP) {
      if (PP) {
        if ("string" == typeof PP) return AP(PP, JP);
        var RP = {}.toString.call(PP).slice(8, -1);
        return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? AP(PP, JP) : void 0
      }
    }
    RP.r(JP), RP.d(JP, {
      api: () => bR,
      config: () => Rf,
      counter: () => gf,
      dom: () => ff,
      findIconDefinition: () => Sf,
      icon: () => lf,
      layer: () => wf,
      library: () => Af,
      noAuto: () => Jf,
      parse: () => sf,
      text: () => If,
      toHtml: () => Gf
    });
    var yP = function() {},
      zP = {},
      pP = {},
      xP = null,
      LP = {
        mark: yP,
        measure: yP
      };
    try {
      "undefined" !== typeof window && (zP = window), "undefined" !== typeof document && (pP = document), "undefined" !== typeof MutationObserver && (xP = MutationObserver), "undefined" !== typeof performance && (LP = performance)
    } catch (BP) {}
    var HP, ZP, nP = (zP.navigator || {}).userAgent,
      DP = void 0 === nP ? "" : nP,
      TP = zP,
      hP = pP,
      aP = xP,
      YP = LP,
      iP = (TP.document, !!hP.documentElement && !!hP.head && "function" === typeof hP.addEventListener && "function" === typeof hP.createElement),
      WP = ~DP.indexOf("MSIE") || ~DP.indexOf("Trident/"),
      mP = {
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
      OP = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      rP = "classic",
      XP = "duotone",
      oP = "sharp",
      NP = "sharp-duotone",
      cP = "chisel",
      FP = "etch",
      kP = "graphite",
      qP = "jelly",
      eP = "jelly-duo",
      dP = "jelly-fill",
      KP = "notdog",
      BP = "notdog-duo",
      QP = "slab",
      CP = "slab-press",
      MP = "thumbprint",
      UP = "utility",
      tP = "utility-duo",
      bP = "utility-fill",
      VP = "whiteboard",
      EP = [rP, XP, oP, NP, cP, FP, kP, qP, eP, dP, KP, BP, QP, CP, MP, UP, tP, bP, VP],
      uP = (SP(SP(SP(SP(SP(SP(SP(SP(SP(SP(HP = {}, rP, "Classic"), XP, "Duotone"), oP, "Sharp"), NP, "Sharp Duotone"), cP, "Chisel"), FP, "Etch"), kP, "Graphite"), qP, "Jelly"), eP, "Jelly Duo"), dP, "Jelly Fill"), SP(SP(SP(SP(SP(SP(SP(SP(SP(HP, KP, "Notdog"), BP, "Notdog Duo"), QP, "Slab"), CP, "Slab Press"), MP, "Thumbprint"), UP, "Utility"), tP, "Utility Duo"), bP, "Utility Fill"), VP, "Whiteboard"), new Map([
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
      PJ = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      JJ = {
        fak: "kit",
        "fa-kit": "kit"
      },
      RJ = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      AJ = (SP(SP({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      fJ = {
        "kit-duotone": "fakd"
      },
      sJ = "duotone-group",
      SJ = "swap-opacity",
      GJ = "primary",
      lJ = "secondary",
      wJ = (SP(SP(SP(SP(SP(SP(SP(SP(SP(SP(ZP = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), SP(SP(SP(SP(SP(SP(SP(SP(SP(ZP, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), SP(SP({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      IJ = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      gJ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      jJ = gJ.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      vJ = [].concat(IP(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", sJ, SJ, GJ, lJ]).concat(gJ.map((function(PP) {
        return "".concat(PP, "x")
      }))).concat(jJ.map((function(PP) {
        return "w-".concat(PP)
      }))),
      yJ = "___FONT_AWESOME___",
      zJ = "svg-inline--fa",
      pJ = "data-fa-i2svg",
      xJ = "data-fa-pseudo-element",
      LJ = "data-prefix",
      HJ = "data-icon",
      ZJ = "fontawesome-i2svg",
      nJ = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      DJ = ["::before", "::after", ":before", ":after"],
      TJ = function() {
        try {
          return !0
        } catch (PP) {
          return !1
        }
      }();

    function hJ(PP) {
      return new Proxy(PP, {
        get: function(PP, JP) {
          return JP in PP ? PP[JP] : PP[rP]
        }
      })
    }
    var aJ = lP({}, mP);
    aJ[rP] = lP(lP(lP(lP({}, {
      "fa-duotone": "duotone"
    }), mP[rP]), JJ), RJ);
    var YJ = hJ(aJ),
      iJ = lP({}, {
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
    iJ[rP] = lP(lP(lP(lP({}, {
      duotone: "fad"
    }), iJ[rP]), AJ), fJ);
    var WJ = hJ(iJ),
      mJ = lP({}, wJ);
    mJ[rP] = lP(lP({}, mJ[rP]), {
      fak: "fa-kit"
    });
    var OJ = hJ(mJ),
      rJ = lP({}, {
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
    rJ[rP] = lP(lP({}, rJ[rP]), {
      "fa-kit": "fak"
    });
    hJ(rJ);
    var XJ = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      oJ = "fa-layers-text",
      NJ = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      cJ = (hJ(lP({}, {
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
      FJ = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      kJ = [].concat(IP(["kit"]), IP(vJ)),
      qJ = TP.FontAwesomeConfig || {};
    if (hP && "function" === typeof hP.querySelector) {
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
      ].forEach((function(PP) {
        var JP = wP(PP, 2),
          RP = JP[0],
          AP = JP[1],
          fP = function(PP) {
            return "" === PP || "false" !== PP && ("true" === PP || PP)
          }(function(PP) {
            var JP = hP.querySelector("script[" + PP + "]");
            if (JP) return JP.getAttribute(PP)
          }(RP));
        void 0 !== fP && null !== fP && (qJ[AP] = fP)
      }))
    }
    var eJ = {
      styleDefault: "solid",
      familyDefault: rP,
      cssPrefix: "fa",
      replacementClass: zJ,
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
    qJ.familyPrefix && (qJ.cssPrefix = qJ.familyPrefix);
    var dJ = lP(lP({}, eJ), qJ);
    dJ.autoReplaceSvg || (dJ.observeMutations = !1);
    var KJ = {};
    Object.keys(eJ).forEach((function(PP) {
      Object.defineProperty(KJ, PP, {
        enumerable: !0,
        set: function(JP) {
          dJ[PP] = JP, BJ.forEach((function(PP) {
            return PP(KJ)
          }))
        },
        get: function() {
          return dJ[PP]
        }
      })
    })), Object.defineProperty(KJ, "familyPrefix", {
      enumerable: !0,
      set: function(PP) {
        dJ.cssPrefix = PP, BJ.forEach((function(PP) {
          return PP(KJ)
        }))
      },
      get: function() {
        return dJ.cssPrefix
      }
    }), TP.FontAwesomeConfig = KJ;
    var BJ = [];
    var QJ = 16,
      CJ = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function MJ() {
      for (var PP = 12, JP = ""; PP-- > 0;) JP += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return JP
    }

    function UJ(PP) {
      for (var JP = [], RP = (PP || []).length >>> 0; RP--;) JP[RP] = PP[RP];
      return JP
    }

    function tJ(PP) {
      return PP.classList ? UJ(PP.classList) : (PP.getAttribute("class") || "").split(" ").filter((function(PP) {
        return PP
      }))
    }

    function bJ(PP) {
      return "".concat(PP).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function VJ(PP) {
      return Object.keys(PP || {}).reduce((function(JP, RP) {
        return JP + "".concat(RP, ": ").concat(PP[RP].trim(), ";")
      }), "")
    }

    function EJ(PP) {
      return PP.size !== CJ.size || PP.x !== CJ.x || PP.y !== CJ.y || PP.rotate !== CJ.rotate || PP.flipX || PP.flipY
    }

    function uJ() {
      var PP = "fa",
        JP = zJ,
        RP = KJ.cssPrefix,
        AP = KJ.replacementClass,
        fP = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (RP !== PP || AP !== JP) {
        var sP = new RegExp("\\.".concat(PP, "\\-"), "g"),
          SP = new RegExp("\\--".concat(PP, "\\-"), "g"),
          GP = new RegExp("\\.".concat(JP), "g");
        fP = fP.replace(sP, ".".concat(RP, "-")).replace(SP, "--".concat(RP, "-")).replace(GP, ".".concat(AP))
      }
      return fP
    }
    var PR = !1;

    function JR() {
      KJ.autoAddCss && !PR && (! function(PP) {
        if (PP && iP) {
          var JP = hP.createElement("style");
          JP.setAttribute("type", "text/css"), JP.innerHTML = PP;
          for (var RP = hP.head.childNodes, AP = null, fP = RP.length - 1; fP > -1; fP--) {
            var sP = RP[fP],
              SP = (sP.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(SP) > -1 && (AP = sP)
          }
          hP.head.insertBefore(JP, AP)
        }
      }(uJ()), PR = !0)
    }
    var RR = {
        mixout: function() {
          return {
            dom: {
              css: uJ,
              insertCss: JR
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              JR()
            },
            beforeI2svg: function() {
              JR()
            }
          }
        }
      },
      AR = TP || {};
    AR[yJ] || (AR[yJ] = {}), AR[yJ].styles || (AR[yJ].styles = {}), AR[yJ].hooks || (AR[yJ].hooks = {}), AR[yJ].shims || (AR[yJ].shims = []);
    var fR = AR[yJ],
      sR = [],
      SR = function() {
        hP.removeEventListener("DOMContentLoaded", SR), GR = 1, sR.map((function(PP) {
          return PP()
        }))
      },
      GR = !1;

    function lR(PP) {
      var JP = PP.tag,
        RP = PP.attributes,
        AP = void 0 === RP ? {} : RP,
        fP = PP.children,
        sP = void 0 === fP ? [] : fP;
      return "string" === typeof PP ? bJ(PP) : "<".concat(JP, " ").concat(function(PP) {
        return Object.keys(PP || {}).reduce((function(JP, RP) {
          return JP + "".concat(RP, '="').concat(bJ(PP[RP]), '" ')
        }), "").trim()
      }(AP), ">").concat(sP.map(lR).join(""), "</").concat(JP, ">")
    }

    function wR(PP, JP, RP) {
      if (PP && PP[JP] && PP[JP][RP]) return {
        prefix: JP,
        iconName: RP,
        icon: PP[JP][RP]
      }
    }
    iP && ((GR = (hP.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(hP.readyState)) || hP.addEventListener("DOMContentLoaded", SR));
    var IR = function(PP, JP, RP, AP) {
      var fP, sP, SP, GP = Object.keys(PP),
        lP = GP.length,
        wP = void 0 !== AP ? function(PP, JP) {
          return function(RP, AP, fP, sP) {
            return PP.call(JP, RP, AP, fP, sP)
          }
        }(JP, AP) : JP;
      for (void 0 === RP ? (fP = 1, SP = PP[GP[0]]) : (fP = 0, SP = RP); fP < lP; fP++) SP = wP(SP, PP[sP = GP[fP]], sP, PP);
      return SP
    };

    function gR(PP) {
      return 1 !== IP(PP).length ? null : PP.codePointAt(0).toString(16)
    }

    function jR(PP) {
      return Object.keys(PP).reduce((function(JP, RP) {
        var AP = PP[RP];
        return !!AP.icon ? JP[AP.iconName] = AP.icon : JP[RP] = AP, JP
      }), {})
    }

    function vR(PP, JP) {
      var RP = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        AP = void 0 !== RP && RP,
        fP = jR(JP);
      "function" !== typeof fR.hooks.addPack || AP ? fR.styles[PP] = lP(lP({}, fR.styles[PP] || {}), fP) : fR.hooks.addPack(PP, jR(JP)), "fas" === PP && vR("fa", JP)
    }
    var yR = fR.styles,
      zR = fR.shims,
      pR = Object.keys(OJ),
      xR = pR.reduce((function(PP, JP) {
        return PP[JP] = Object.keys(OJ[JP]), PP
      }), {}),
      LR = null,
      HR = {},
      ZR = {},
      nR = {},
      DR = {},
      TR = {};

    function hR(PP, JP) {
      var RP, AP = JP.split("-"),
        fP = AP[0],
        sP = AP.slice(1).join("-");
      return fP !== PP || "" === sP || (RP = sP, ~kJ.indexOf(RP)) ? null : sP
    }
    var aR, YR = function() {
      var PP = function(PP) {
        return IR(yR, (function(JP, RP, AP) {
          return JP[AP] = IR(RP, PP, {}), JP
        }), {})
      };
      HR = PP((function(PP, JP, RP) {
        (JP[3] && (PP[JP[3]] = RP), JP[2]) && JP[2].filter((function(PP) {
          return "number" === typeof PP
        })).forEach((function(JP) {
          PP[JP.toString(16)] = RP
        }));
        return PP
      })), ZR = PP((function(PP, JP, RP) {
        (PP[RP] = RP, JP[2]) && JP[2].filter((function(PP) {
          return "string" === typeof PP
        })).forEach((function(JP) {
          PP[JP] = RP
        }));
        return PP
      })), TR = PP((function(PP, JP, RP) {
        var AP = JP[2];
        return PP[RP] = RP, AP.forEach((function(JP) {
          PP[JP] = RP
        })), PP
      }));
      var JP = "far" in yR || KJ.autoFetchSvg,
        RP = IR(zR, (function(PP, RP) {
          var AP = RP[0],
            fP = RP[1],
            sP = RP[2];
          return "far" !== fP || JP || (fP = "fas"), "string" === typeof AP && (PP.names[AP] = {
            prefix: fP,
            iconName: sP
          }), "number" === typeof AP && (PP.unicodes[AP.toString(16)] = {
            prefix: fP,
            iconName: sP
          }), PP
        }), {
          names: {},
          unicodes: {}
        });
      nR = RP.names, DR = RP.unicodes, LR = rR(KJ.styleDefault, {
        family: KJ.familyDefault
      })
    };

    function iR(PP, JP) {
      return (HR[PP] || {})[JP]
    }

    function WR(PP, JP) {
      return (TR[PP] || {})[JP]
    }

    function mR(PP) {
      return nR[PP] || {
        prefix: null,
        iconName: null
      }
    }

    function OR() {
      return LR
    }
    aR = function(PP) {
      LR = rR(PP.styleDefault, {
        family: KJ.familyDefault
      })
    }, BJ.push(aR), YR();

    function rR(PP) {
      var JP = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        RP = void 0 === JP ? rP : JP,
        AP = YJ[RP][PP];
      if (RP === XP && !PP) return "fad";
      var fP = WJ[RP][PP] || WJ[RP][AP],
        sP = PP in fR.styles ? PP : null;
      return fP || sP || null
    }

    function XR(PP) {
      return PP.sort().filter((function(PP, JP, RP) {
        return RP.indexOf(PP) === JP
      }))
    }
    var oR = IJ.concat(PJ);

    function NR(PP) {
      var JP = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        RP = void 0 !== JP && JP,
        AP = null,
        fP = XR(PP.filter((function(PP) {
          return oR.includes(PP)
        }))),
        sP = XR(PP.filter((function(PP) {
          return !oR.includes(PP)
        }))),
        SP = wP(fP.filter((function(PP) {
          return AP = PP, !OP.includes(PP)
        })), 1)[0],
        GP = void 0 === SP ? null : SP,
        IP = function(PP) {
          var JP = rP,
            RP = pR.reduce((function(PP, JP) {
              return PP[JP] = "".concat(KJ.cssPrefix, "-").concat(JP), PP
            }), {});
          return EP.forEach((function(AP) {
            (PP.includes(RP[AP]) || PP.some((function(PP) {
              return xR[AP].includes(PP)
            }))) && (JP = AP)
          })), JP
        }(fP),
        gP = lP(lP({}, function(PP) {
          var JP = [],
            RP = null;
          return PP.forEach((function(PP) {
            var AP = hR(KJ.cssPrefix, PP);
            AP ? RP = AP : PP && JP.push(PP)
          })), {
            iconName: RP,
            rest: JP
          }
        }(sP)), {}, {
          prefix: rR(GP, {
            family: IP
          })
        });
      return lP(lP(lP({}, gP), function(PP) {
        var JP = PP.values,
          RP = PP.family,
          AP = PP.canonical,
          fP = PP.givenPrefix,
          sP = void 0 === fP ? "" : fP,
          SP = PP.styles,
          GP = void 0 === SP ? {} : SP,
          lP = PP.config,
          wP = void 0 === lP ? {} : lP,
          IP = RP === XP,
          gP = JP.includes("fa-duotone") || JP.includes("fad"),
          jP = "duotone" === wP.familyDefault,
          vP = "fad" === AP.prefix || "fa-duotone" === AP.prefix;
        !IP && (gP || jP || vP) && (AP.prefix = "fad");
        (JP.includes("fa-brands") || JP.includes("fab")) && (AP.prefix = "fab");
        if (!AP.prefix && cR.includes(RP)) {
          if (Object.keys(GP).find((function(PP) {
              return FR.includes(PP)
            })) || wP.autoFetchSvg) {
            var yP = uP.get(RP).defaultShortPrefixId;
            AP.prefix = yP, AP.iconName = WR(AP.prefix, AP.iconName) || AP.iconName
          }
        }
        "fa" !== AP.prefix && "fa" !== sP || (AP.prefix = OR() || "fas");
        return AP
      }({
        values: PP,
        family: IP,
        styles: yR,
        config: KJ,
        canonical: gP,
        givenPrefix: AP
      })), function(PP, JP, RP) {
        var AP = RP.prefix,
          fP = RP.iconName;
        if (PP || !AP || !fP) return {
          prefix: AP,
          iconName: fP
        };
        var sP = "fa" === JP ? mR(fP) : {},
          SP = WR(AP, fP);
        fP = sP.iconName || SP || fP, "far" !== (AP = sP.prefix || AP) || yR.far || !yR.fas || KJ.autoFetchSvg || (AP = "fas");
        return {
          prefix: AP,
          iconName: fP
        }
      }(RP, AP, gP))
    }
    var cR = EP.filter((function(PP) {
        return PP !== rP || PP !== XP
      })),
      FR = Object.keys(wJ).filter((function(PP) {
        return PP !== rP
      })).map((function(PP) {
        return Object.keys(wJ[PP])
      })).flat();
    var kR = function() {
        return function(PP, JP, RP) {
          return JP && fP(PP.prototype, JP), RP && fP(PP, RP), Object.defineProperty(PP, "prototype", {
            writable: !1
          }), PP
        }((function PP() {
          ! function(PP, JP) {
            if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
          }(this, PP), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var PP = this, JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
            var fP = RP.reduce(this._pullDefinitions, {});
            Object.keys(fP).forEach((function(JP) {
              PP.definitions[JP] = lP(lP({}, PP.definitions[JP] || {}), fP[JP]), vR(JP, fP[JP]);
              var RP = OJ[rP][JP];
              RP && vR(RP, fP[JP]), YR()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(PP, JP) {
            var RP = JP.prefix && JP.iconName && JP.icon ? {
              0: JP
            } : JP;
            return Object.keys(RP).map((function(JP) {
              var AP = RP[JP],
                fP = AP.prefix,
                sP = AP.iconName,
                SP = AP.icon,
                GP = SP[2];
              PP[fP] || (PP[fP] = {}), GP.length > 0 && GP.forEach((function(JP) {
                "string" === typeof JP && (PP[fP][JP] = SP)
              })), PP[fP][sP] = SP
            })), PP
          }
        }])
      }(),
      qR = [],
      eR = {},
      dR = {},
      KR = Object.keys(dR);

    function BR(PP, JP) {
      for (var RP = arguments.length, AP = new Array(RP > 2 ? RP - 2 : 0), fP = 2; fP < RP; fP++) AP[fP - 2] = arguments[fP];
      return (eR[PP] || []).forEach((function(PP) {
        JP = PP.apply(null, [JP].concat(AP))
      })), JP
    }

    function QR(PP) {
      for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
      (eR[PP] || []).forEach((function(PP) {
        PP.apply(null, RP)
      }))
    }

    function CR() {
      var PP = arguments[0],
        JP = Array.prototype.slice.call(arguments, 1);
      return dR[PP] ? dR[PP].apply(null, JP) : void 0
    }

    function MR(PP) {
      "fa" === PP.prefix && (PP.prefix = "fas");
      var JP = PP.iconName,
        RP = PP.prefix || OR();
      if (JP) return JP = WR(RP, JP) || JP, wR(UR.definitions, RP, JP) || wR(fR.styles, RP, JP)
    }
    var UR = new kR,
      tR = {
        i2svg: function() {
          var PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return iP ? (QR("beforeI2svg", PP), CR("pseudoElements2svg", PP), CR("i2svg", PP)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var PP, JP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RP = JP.autoReplaceSvgRoot;
          !1 === KJ.autoReplaceSvg && (KJ.autoReplaceSvg = !0), KJ.observeMutations = !0, PP = function() {
            VR({
              autoReplaceSvgRoot: RP
            }), QR("watch", JP)
          }, iP && (GR ? setTimeout(PP, 0) : sR.push(PP))
        }
      },
      bR = {
        noAuto: function() {
          KJ.autoReplaceSvg = !1, KJ.observeMutations = !1, QR("noAuto")
        },
        config: KJ,
        dom: tR,
        parse: {
          icon: function(PP) {
            if (null === PP) return null;
            if ("object" === jP(PP) && PP.prefix && PP.iconName) return {
              prefix: PP.prefix,
              iconName: WR(PP.prefix, PP.iconName) || PP.iconName
            };
            if (Array.isArray(PP) && 2 === PP.length) {
              var JP = 0 === PP[1].indexOf("fa-") ? PP[1].slice(3) : PP[1],
                RP = rR(PP[0]);
              return {
                prefix: RP,
                iconName: WR(RP, JP) || JP
              }
            }
            if ("string" === typeof PP && (PP.indexOf("".concat(KJ.cssPrefix, "-")) > -1 || PP.match(XJ))) {
              var AP = NR(PP.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: AP.prefix || OR(),
                iconName: WR(AP.prefix, AP.iconName) || AP.iconName
              }
            }
            if ("string" === typeof PP) {
              var fP = OR();
              return {
                prefix: fP,
                iconName: WR(fP, PP) || PP
              }
            }
          }
        },
        library: UR,
        findIconDefinition: MR,
        toHtml: lR
      },
      VR = function() {
        var PP = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          JP = void 0 === PP ? hP : PP;
        (Object.keys(fR.styles).length > 0 || KJ.autoFetchSvg) && iP && KJ.autoReplaceSvg && bR.dom.i2svg({
          node: JP
        })
      };

    function ER(PP, JP) {
      return Object.defineProperty(PP, "abstract", {
        get: JP
      }), Object.defineProperty(PP, "html", {
        get: function() {
          return PP.abstract.map((function(PP) {
            return lR(PP)
          }))
        }
      }), Object.defineProperty(PP, "node", {
        get: function() {
          if (iP) {
            var JP = hP.createElement("div");
            return JP.innerHTML = PP.html, JP.children
          }
        }
      }), PP
    }

    function uR(PP) {
      var JP = PP.icons,
        RP = JP.main,
        AP = JP.mask,
        fP = PP.prefix,
        sP = PP.iconName,
        SP = PP.transform,
        GP = PP.symbol,
        wP = PP.maskId,
        IP = PP.extra,
        gP = PP.watchable,
        jP = void 0 !== gP && gP,
        vP = AP.found ? AP : RP,
        yP = vP.width,
        zP = vP.height,
        pP = [KJ.replacementClass, sP ? "".concat(KJ.cssPrefix, "-").concat(sP) : ""].filter((function(PP) {
          return -1 === IP.classes.indexOf(PP)
        })).filter((function(PP) {
          return "" !== PP || !!PP
        })).concat(IP.classes).join(" "),
        xP = {
          children: [],
          attributes: lP(lP({}, IP.attributes), {}, {
            "data-prefix": fP,
            "data-icon": sP,
            class: pP,
            role: IP.attributes.role || "img",
            viewBox: "0 0 ".concat(yP, " ").concat(zP)
          })
        };
      (function(PP) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(JP) {
          return JP in PP
        }))
      })(IP.attributes) || IP.attributes["aria-hidden"] || (xP.attributes["aria-hidden"] = "true"), jP && (xP.attributes[pJ] = "");
      var LP = lP(lP({}, xP), {}, {
          prefix: fP,
          iconName: sP,
          main: RP,
          mask: AP,
          maskId: wP,
          transform: SP,
          symbol: GP,
          styles: lP({}, IP.styles)
        }),
        HP = AP.found && RP.found ? CR("generateAbstractMask", LP) || {
          children: [],
          attributes: {}
        } : CR("generateAbstractIcon", LP) || {
          children: [],
          attributes: {}
        },
        ZP = HP.children,
        nP = HP.attributes;
      return LP.children = ZP, LP.attributes = nP, GP ? function(PP) {
        var JP = PP.prefix,
          RP = PP.iconName,
          AP = PP.children,
          fP = PP.attributes,
          sP = PP.symbol,
          SP = !0 === sP ? "".concat(JP, "-").concat(KJ.cssPrefix, "-").concat(RP) : sP;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: lP(lP({}, fP), {}, {
              id: SP
            }),
            children: AP
          }]
        }]
      }(LP) : function(PP) {
        var JP = PP.children,
          RP = PP.main,
          AP = PP.mask,
          fP = PP.attributes,
          sP = PP.styles,
          SP = PP.transform;
        if (EJ(SP) && RP.found && !AP.found) {
          var GP = {
            x: RP.width / RP.height / 2,
            y: .5
          };
          fP.style = VJ(lP(lP({}, sP), {}, {
            "transform-origin": "".concat(GP.x + SP.x / 16, "em ").concat(GP.y + SP.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: fP,
          children: JP
        }]
      }(LP)
    }

    function PA(PP) {
      var JP = PP.content,
        RP = PP.width,
        AP = PP.height,
        fP = PP.transform,
        sP = PP.extra,
        SP = PP.watchable,
        GP = void 0 !== SP && SP,
        wP = lP(lP({}, sP.attributes), {}, {
          class: sP.classes.join(" ")
        });
      GP && (wP[pJ] = "");
      var IP = lP({}, sP.styles);
      EJ(fP) && (IP.transform = function(PP) {
        var JP = PP.transform,
          RP = PP.width,
          AP = void 0 === RP ? 16 : RP,
          fP = PP.height,
          sP = void 0 === fP ? 16 : fP,
          SP = PP.startCentered,
          GP = void 0 !== SP && SP,
          lP = "";
        return lP += GP && WP ? "translate(".concat(JP.x / QJ - AP / 2, "em, ").concat(JP.y / QJ - sP / 2, "em) ") : GP ? "translate(calc(-50% + ".concat(JP.x / QJ, "em), calc(-50% + ").concat(JP.y / QJ, "em)) ") : "translate(".concat(JP.x / QJ, "em, ").concat(JP.y / QJ, "em) "), lP += "scale(".concat(JP.size / QJ * (JP.flipX ? -1 : 1), ", ").concat(JP.size / QJ * (JP.flipY ? -1 : 1), ") "), lP + "rotate(".concat(JP.rotate, "deg) ")
      }({
        transform: fP,
        startCentered: !0,
        width: RP,
        height: AP
      }), IP["-webkit-transform"] = IP.transform);
      var gP = VJ(IP);
      gP.length > 0 && (wP.style = gP);
      var jP = [];
      return jP.push({
        tag: "span",
        attributes: wP,
        children: [JP]
      }), jP
    }
    var JA = fR.styles;

    function RA(PP) {
      var JP = PP[0],
        RP = PP[1],
        AP = wP(PP.slice(4), 1)[0];
      return {
        found: !0,
        width: JP,
        height: RP,
        icon: Array.isArray(AP) ? {
          tag: "g",
          attributes: {
            class: "".concat(KJ.cssPrefix, "-").concat(FJ.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(KJ.cssPrefix, "-").concat(FJ.SECONDARY),
              fill: "currentColor",
              d: AP[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(KJ.cssPrefix, "-").concat(FJ.PRIMARY),
              fill: "currentColor",
              d: AP[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: AP
          }
        }
      }
    }
    var AA = {
      found: !1,
      width: 512,
      height: 512
    };

    function fA(PP, JP) {
      var RP = JP;
      return "fa" === JP && null !== KJ.styleDefault && (JP = OR()), new Promise((function(AP, fP) {
        if ("fa" === RP) {
          var sP = mR(PP) || {};
          PP = sP.iconName || PP, JP = sP.prefix || JP
        }
        if (PP && JP && JA[JP] && JA[JP][PP]) return AP(RA(JA[JP][PP]));
        ! function(PP, JP) {
          TJ || KJ.showMissingIcons || !PP || console.error('Icon with name "'.concat(PP, '" and prefix "').concat(JP, '" is missing.'))
        }(PP, JP), AP(lP(lP({}, AA), {}, {
          icon: KJ.showMissingIcons && PP && CR("missingIconAbstract") || {}
        }))
      }))
    }
    var sA = function() {},
      SA = KJ.measurePerformance && YP && YP.mark && YP.measure ? YP : {
        mark: sA,
        measure: sA
      },
      GA = 'FA "7.2.0"',
      lA = function(PP) {
        SA.mark("".concat(GA, " ").concat(PP, " ends")), SA.measure("".concat(GA, " ").concat(PP), "".concat(GA, " ").concat(PP, " begins"), "".concat(GA, " ").concat(PP, " ends"))
      },
      wA = function(PP) {
        return SA.mark("".concat(GA, " ").concat(PP, " begins")),
          function() {
            return lA(PP)
          }
      },
      IA = function() {};

    function gA(PP) {
      return "string" === typeof(PP.getAttribute ? PP.getAttribute(pJ) : null)
    }

    function jA(PP) {
      return hP.createElementNS("http://www.w3.org/2000/svg", PP)
    }

    function vA(PP) {
      return hP.createElement(PP)
    }

    function yA(PP) {
      var JP = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        RP = void 0 === JP ? "svg" === PP.tag ? jA : vA : JP;
      if ("string" === typeof PP) return hP.createTextNode(PP);
      var AP = RP(PP.tag);
      return Object.keys(PP.attributes || []).forEach((function(JP) {
        AP.setAttribute(JP, PP.attributes[JP])
      })), (PP.children || []).forEach((function(PP) {
        AP.appendChild(yA(PP, {
          ceFn: RP
        }))
      })), AP
    }
    var zA = {
      replace: function(PP) {
        var JP = PP[0];
        if (JP.parentNode)
          if (PP[1].forEach((function(PP) {
              JP.parentNode.insertBefore(yA(PP), JP)
            })), null === JP.getAttribute(pJ) && KJ.keepOriginalSource) {
            var RP = hP.createComment(function(PP) {
              var JP = " ".concat(PP.outerHTML, " ");
              return "".concat(JP, "Font Awesome fontawesome.com ")
            }(JP));
            JP.parentNode.replaceChild(RP, JP)
          } else JP.remove()
      },
      nest: function(PP) {
        var JP = PP[0],
          RP = PP[1];
        if (~tJ(JP).indexOf(KJ.replacementClass)) return zA.replace(PP);
        var AP = new RegExp("".concat(KJ.cssPrefix, "-.*"));
        if (delete RP[0].attributes.id, RP[0].attributes.class) {
          var fP = RP[0].attributes.class.split(" ").reduce((function(PP, JP) {
            return JP === KJ.replacementClass || JP.match(AP) ? PP.toSvg.push(JP) : PP.toNode.push(JP), PP
          }), {
            toNode: [],
            toSvg: []
          });
          RP[0].attributes.class = fP.toSvg.join(" "), 0 === fP.toNode.length ? JP.removeAttribute("class") : JP.setAttribute("class", fP.toNode.join(" "))
        }
        var sP = RP.map((function(PP) {
          return lR(PP)
        })).join("\n");
        JP.setAttribute(pJ, ""), JP.innerHTML = sP
      }
    };

    function pA(PP) {
      PP()
    }

    function xA(PP, JP) {
      var RP = "function" === typeof JP ? JP : IA;
      if (0 === PP.length) RP();
      else {
        var AP = pA;
        "async" === KJ.mutateApproach && (AP = TP.requestAnimationFrame || pA), AP((function() {
          var JP = !0 === KJ.autoReplaceSvg ? zA.replace : zA[KJ.autoReplaceSvg] || zA.replace,
            AP = wA("mutate");
          PP.map(JP), AP(), RP()
        }))
      }
    }
    var LA = !1;

    function HA() {
      LA = !0
    }

    function ZA() {
      LA = !1
    }
    var nA = null;

    function DA(PP) {
      if (aP && KJ.observeMutations) {
        var JP = PP.treeCallback,
          RP = void 0 === JP ? IA : JP,
          AP = PP.nodeCallback,
          fP = void 0 === AP ? IA : AP,
          sP = PP.pseudoElementsCallback,
          SP = void 0 === sP ? IA : sP,
          GP = PP.observeMutationsRoot,
          lP = void 0 === GP ? hP : GP;
        nA = new aP((function(PP) {
          if (!LA) {
            var JP = OR();
            UJ(PP).forEach((function(PP) {
              if ("childList" === PP.type && PP.addedNodes.length > 0 && !gA(PP.addedNodes[0]) && (KJ.searchPseudoElements && SP(PP.target), RP(PP.target)), "attributes" === PP.type && PP.target.parentNode && KJ.searchPseudoElements && SP([PP.target], !0), "attributes" === PP.type && gA(PP.target) && ~cJ.indexOf(PP.attributeName))
                if ("class" === PP.attributeName && function(PP) {
                    var JP = PP.getAttribute ? PP.getAttribute(LJ) : null,
                      RP = PP.getAttribute ? PP.getAttribute(HJ) : null;
                    return JP && RP
                  }(PP.target)) {
                  var AP = NR(tJ(PP.target)),
                    sP = AP.prefix,
                    GP = AP.iconName;
                  PP.target.setAttribute(LJ, sP || JP), GP && PP.target.setAttribute(HJ, GP)
                } else(lP = PP.target) && lP.classList && lP.classList.contains && lP.classList.contains(KJ.replacementClass) && fP(PP.target);
              var lP
            }))
          }
        })), iP && nA.observe(lP, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function TA(PP) {
      var JP, RP, AP = PP.getAttribute("data-prefix"),
        fP = PP.getAttribute("data-icon"),
        sP = void 0 !== PP.innerText ? PP.innerText.trim() : "",
        SP = NR(tJ(PP));
      return SP.prefix || (SP.prefix = OR()), AP && fP && (SP.prefix = AP, SP.iconName = fP), SP.iconName && SP.prefix || (SP.prefix && sP.length > 0 && (SP.iconName = (JP = SP.prefix, RP = PP.innerText, (ZR[JP] || {})[RP] || iR(SP.prefix, gR(PP.innerText)))), !SP.iconName && KJ.autoFetchSvg && PP.firstChild && PP.firstChild.nodeType === Node.TEXT_NODE && (SP.iconName = PP.firstChild.data)), SP
    }

    function hA(PP) {
      var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        RP = TA(PP),
        AP = RP.iconName,
        fP = RP.prefix,
        sP = RP.rest,
        SP = function(PP) {
          return UJ(PP.attributes).reduce((function(PP, JP) {
            return "class" !== PP.name && "style" !== PP.name && (PP[JP.name] = JP.value), PP
          }), {})
        }(PP),
        GP = BR("parseNodeAttributes", {}, PP),
        wP = JP.styleParser ? function(PP) {
          var JP = PP.getAttribute("style"),
            RP = [];
          return JP && (RP = JP.split(";").reduce((function(PP, JP) {
            var RP = JP.split(":"),
              AP = RP[0],
              fP = RP.slice(1);
            return AP && fP.length > 0 && (PP[AP] = fP.join(":").trim()), PP
          }), {})), RP
        }(PP) : [];
      return lP({
        iconName: AP,
        prefix: fP,
        transform: CJ,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: sP,
          styles: wP,
          attributes: SP
        }
      }, GP)
    }
    var aA = fR.styles;

    function YA(PP) {
      var JP = "nest" === KJ.autoReplaceSvg ? hA(PP, {
        styleParser: !1
      }) : hA(PP);
      return ~JP.extra.classes.indexOf(oJ) ? CR("generateLayersText", PP, JP) : CR("generateSvgReplacementMutation", PP, JP)
    }

    function iA(PP) {
      var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!iP) return Promise.resolve();
      var RP = hP.documentElement.classList,
        AP = function(PP) {
          return RP.add("".concat(ZJ, "-").concat(PP))
        },
        fP = function(PP) {
          return RP.remove("".concat(ZJ, "-").concat(PP))
        },
        sP = KJ.autoFetchSvg ? [].concat(IP(PJ), IP(IJ)) : OP.concat(Object.keys(aA));
      sP.includes("fa") || sP.push("fa");
      var SP = [".".concat(oJ, ":not([").concat(pJ, "])")].concat(sP.map((function(PP) {
        return ".".concat(PP, ":not([").concat(pJ, "])")
      }))).join(", ");
      if (0 === SP.length) return Promise.resolve();
      var GP = [];
      try {
        GP = UJ(PP.querySelectorAll(SP))
      } catch (gP) {}
      if (!(GP.length > 0)) return Promise.resolve();
      AP("pending"), fP("complete");
      var lP = wA("onTree"),
        wP = GP.reduce((function(PP, JP) {
          try {
            var RP = YA(JP);
            RP && PP.push(RP)
          } catch (gP) {
            TJ || "MissingIcon" === gP.name && console.error(gP)
          }
          return PP
        }), []);
      return new Promise((function(PP, RP) {
        Promise.all(wP).then((function(RP) {
          xA(RP, (function() {
            AP("active"), AP("complete"), fP("pending"), "function" === typeof JP && JP(), lP(), PP()
          }))
        })).catch((function(PP) {
          lP(), RP(PP)
        }))
      }))
    }

    function WA(PP) {
      var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      YA(PP).then((function(PP) {
        PP && xA([PP], JP)
      }))
    }
    var mA = function(PP) {
        var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          RP = JP.transform,
          AP = void 0 === RP ? CJ : RP,
          fP = JP.symbol,
          sP = void 0 !== fP && fP,
          SP = JP.mask,
          GP = void 0 === SP ? null : SP,
          wP = JP.maskId,
          IP = void 0 === wP ? null : wP,
          gP = JP.classes,
          jP = void 0 === gP ? [] : gP,
          vP = JP.attributes,
          yP = void 0 === vP ? {} : vP,
          zP = JP.styles,
          pP = void 0 === zP ? {} : zP;
        if (PP) {
          var xP = PP.prefix,
            LP = PP.iconName,
            HP = PP.icon;
          return ER(lP({
            type: "icon"
          }, PP), (function() {
            return QR("beforeDOMElementCreation", {
              iconDefinition: PP,
              params: JP
            }), uR({
              icons: {
                main: RA(HP),
                mask: GP ? RA(GP.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: xP,
              iconName: LP,
              transform: lP(lP({}, CJ), AP),
              symbol: sP,
              maskId: IP,
              extra: {
                attributes: yP,
                styles: pP,
                classes: jP
              }
            })
          }))
        }
      },
      OA = {
        mixout: function() {
          return {
            icon: (PP = mA, function(JP) {
              var RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                AP = (JP || {}).icon ? JP : MR(JP || {}),
                fP = RP.mask;
              return fP && (fP = (fP || {}).icon ? fP : MR(fP || {})), PP(AP, lP(lP({}, RP), {}, {
                mask: fP
              }))
            })
          };
          var PP
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(PP) {
              return PP.treeCallback = iA, PP.nodeCallback = WA, PP
            }
          }
        },
        provides: function(PP) {
          PP.i2svg = function(PP) {
            var JP = PP.node,
              RP = void 0 === JP ? hP : JP,
              AP = PP.callback;
            return iA(RP, void 0 === AP ? function() {} : AP)
          }, PP.generateSvgReplacementMutation = function(PP, JP) {
            var RP = JP.iconName,
              AP = JP.prefix,
              fP = JP.transform,
              sP = JP.symbol,
              SP = JP.mask,
              GP = JP.maskId,
              lP = JP.extra;
            return new Promise((function(JP, IP) {
              Promise.all([fA(RP, AP), SP.iconName ? fA(SP.iconName, SP.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(SP) {
                var IP = wP(SP, 2),
                  gP = IP[0],
                  jP = IP[1];
                JP([PP, uR({
                  icons: {
                    main: gP,
                    mask: jP
                  },
                  prefix: AP,
                  iconName: RP,
                  transform: fP,
                  symbol: sP,
                  maskId: GP,
                  extra: lP,
                  watchable: !0
                })])
              })).catch(IP)
            }))
          }, PP.generateAbstractIcon = function(PP) {
            var JP, RP = PP.children,
              AP = PP.attributes,
              fP = PP.main,
              sP = PP.transform,
              SP = VJ(PP.styles);
            return SP.length > 0 && (AP.style = SP), EJ(sP) && (JP = CR("generateAbstractTransformGrouping", {
              main: fP,
              transform: sP,
              containerWidth: fP.width,
              iconWidth: fP.width
            })), RP.push(JP || fP.icon), {
              children: RP,
              attributes: AP
            }
          }
        }
      },
      rA = {
        mixout: function() {
          return {
            layer: function(PP) {
              var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                RP = JP.classes,
                AP = void 0 === RP ? [] : RP;
              return ER({
                type: "layer"
              }, (function() {
                QR("beforeDOMElementCreation", {
                  assembler: PP,
                  params: JP
                });
                var RP = [];
                return PP((function(PP) {
                  Array.isArray(PP) ? PP.map((function(PP) {
                    RP = RP.concat(PP.abstract)
                  })) : RP = RP.concat(PP.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(KJ.cssPrefix, "-layers")].concat(IP(AP)).join(" ")
                  },
                  children: RP
                }]
              }))
            }
          }
        }
      },
      XA = {
        mixout: function() {
          return {
            counter: function(PP) {
              var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                RP = JP.title,
                AP = void 0 === RP ? null : RP,
                fP = JP.classes,
                sP = void 0 === fP ? [] : fP,
                SP = JP.attributes,
                GP = void 0 === SP ? {} : SP,
                wP = JP.styles,
                gP = void 0 === wP ? {} : wP;
              return ER({
                type: "counter",
                content: PP
              }, (function() {
                return QR("beforeDOMElementCreation", {
                    content: PP,
                    params: JP
                  }),
                  function(PP) {
                    var JP = PP.content,
                      RP = PP.extra,
                      AP = lP(lP({}, RP.attributes), {}, {
                        class: RP.classes.join(" ")
                      }),
                      fP = VJ(RP.styles);
                    fP.length > 0 && (AP.style = fP);
                    var sP = [];
                    return sP.push({
                      tag: "span",
                      attributes: AP,
                      children: [JP]
                    }), sP
                  }({
                    content: PP.toString(),
                    title: AP,
                    extra: {
                      attributes: GP,
                      styles: gP,
                      classes: ["".concat(KJ.cssPrefix, "-layers-counter")].concat(IP(sP))
                    }
                  })
              }))
            }
          }
        }
      },
      oA = {
        mixout: function() {
          return {
            text: function(PP) {
              var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                RP = JP.transform,
                AP = void 0 === RP ? CJ : RP,
                fP = JP.classes,
                sP = void 0 === fP ? [] : fP,
                SP = JP.attributes,
                GP = void 0 === SP ? {} : SP,
                wP = JP.styles,
                gP = void 0 === wP ? {} : wP;
              return ER({
                type: "text",
                content: PP
              }, (function() {
                return QR("beforeDOMElementCreation", {
                  content: PP,
                  params: JP
                }), PA({
                  content: PP,
                  transform: lP(lP({}, CJ), AP),
                  extra: {
                    attributes: GP,
                    styles: gP,
                    classes: ["".concat(KJ.cssPrefix, "-layers-text")].concat(IP(sP))
                  }
                })
              }))
            }
          }
        },
        provides: function(PP) {
          PP.generateLayersText = function(PP, JP) {
            var RP = JP.transform,
              AP = JP.extra,
              fP = null,
              sP = null;
            if (WP) {
              var SP = parseInt(getComputedStyle(PP).fontSize, 10),
                GP = PP.getBoundingClientRect();
              fP = GP.width / SP, sP = GP.height / SP
            }
            return Promise.resolve([PP, PA({
              content: PP.innerHTML,
              width: fP,
              height: sP,
              transform: RP,
              extra: AP,
              watchable: !0
            })])
          }
        }
      },
      NA = new RegExp('"', "ug"),
      cA = [1105920, 1112319],
      FA = lP(lP(lP(lP({}, {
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
      kA = Object.keys(FA).reduce((function(PP, JP) {
        return PP[JP.toLowerCase()] = FA[JP], PP
      }), {}),
      qA = Object.keys(kA).reduce((function(PP, JP) {
        var RP = kA[JP];
        return PP[JP] = RP[900] || IP(Object.entries(RP))[0][1], PP
      }), {});

    function eA(PP, JP) {
      var RP = "".concat("data-fa-pseudo-element-pending").concat(JP.replace(":", "-"));
      return new Promise((function(AP, fP) {
        if (null !== PP.getAttribute(RP)) return AP();
        var sP = UJ(PP.children).filter((function(PP) {
            return PP.getAttribute(xJ) === JP
          }))[0],
          SP = TP.getComputedStyle(PP, JP),
          GP = SP.getPropertyValue("font-family"),
          wP = GP.match(NJ),
          gP = SP.getPropertyValue("font-weight"),
          jP = SP.getPropertyValue("content");
        if (sP && !wP) return PP.removeChild(sP), AP();
        if (wP && "none" !== jP && "" !== jP) {
          var vP = SP.getPropertyValue("content"),
            yP = function(PP, JP) {
              var RP = PP.replace(/^['"]|['"]$/g, "").toLowerCase(),
                AP = parseInt(JP),
                fP = isNaN(AP) ? "normal" : AP;
              return (kA[RP] || {})[fP] || qA[RP]
            }(GP, gP),
            zP = function(PP) {
              return gR(IP(PP.replace(NA, ""))[0] || "")
            }(vP),
            pP = wP[0].startsWith("FontAwesome"),
            xP = function(PP) {
              var JP = PP.getPropertyValue("font-feature-settings").includes("ss01"),
                RP = PP.getPropertyValue("content").replace(NA, ""),
                AP = RP.codePointAt(0),
                fP = AP >= cA[0] && AP <= cA[1],
                sP = 2 === RP.length && RP[0] === RP[1];
              return fP || sP || JP
            }(SP),
            LP = iR(yP, zP),
            HP = LP;
          if (pP) {
            var ZP = function(PP) {
              var JP = DR[PP],
                RP = iR("fas", PP);
              return JP || (RP ? {
                prefix: "fas",
                iconName: RP
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(zP);
            ZP.iconName && ZP.prefix && (LP = ZP.iconName, yP = ZP.prefix)
          }
          if (!LP || xP || sP && sP.getAttribute(LJ) === yP && sP.getAttribute(HJ) === HP) AP();
          else {
            PP.setAttribute(RP, HP), sP && PP.removeChild(sP);
            var nP = {
                iconName: null,
                prefix: null,
                transform: CJ,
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
              DP = nP.extra;
            DP.attributes[xJ] = JP, fA(LP, yP).then((function(fP) {
              var sP = uR(lP(lP({}, nP), {}, {
                  icons: {
                    main: fP,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: yP,
                  iconName: HP,
                  extra: DP,
                  watchable: !0
                })),
                SP = hP.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === JP ? PP.insertBefore(SP, PP.firstChild) : PP.appendChild(SP), SP.outerHTML = sP.map((function(PP) {
                return lR(PP)
              })).join("\n"), PP.removeAttribute(RP), AP()
            })).catch(fP)
          }
        } else AP()
      }))
    }

    function dA(PP) {
      return Promise.all([eA(PP, "::before"), eA(PP, "::after")])
    }

    function KA(PP) {
      return PP.parentNode !== document.head && !~nJ.indexOf(PP.tagName.toUpperCase()) && !PP.getAttribute(xJ) && (!PP.parentNode || "svg" !== PP.parentNode.tagName)
    }
    var BA = function(PP) {
        return !!PP && DJ.some((function(JP) {
          return PP.includes(JP)
        }))
      },
      QA = function(PP) {
        if (!PP) return [];
        var JP = new Set,
          RP = PP.split(/,(?![^()]*\))/).map((function(PP) {
            return PP.trim()
          }));
        RP = RP.flatMap((function(PP) {
          return PP.includes("(") ? PP : PP.split(",").map((function(PP) {
            return PP.trim()
          }))
        }));
        var AP, fP = sP(RP);
        try {
          for (fP.s(); !(AP = fP.n()).done;) {
            var SP = AP.value;
            if (BA(SP)) {
              var GP = DJ.reduce((function(PP, JP) {
                return PP.replace(JP, "")
              }), SP);
              "" !== GP && "*" !== GP && JP.add(GP)
            }
          }
        } catch (lP) {
          fP.e(lP)
        } finally {
          fP.f()
        }
        return JP
      };

    function CA(PP) {
      if (iP) {
        var JP;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) JP = PP;
        else if (KJ.searchPseudoElementsFullScan) JP = PP.querySelectorAll("*");
        else {
          var RP, AP = new Set,
            fP = sP(document.styleSheets);
          try {
            for (fP.s(); !(RP = fP.n()).done;) {
              var SP = RP.value;
              try {
                var GP, lP = sP(SP.cssRules);
                try {
                  for (lP.s(); !(GP = lP.n()).done;) {
                    var wP, IP = GP.value,
                      gP = sP(QA(IP.selectorText));
                    try {
                      for (gP.s(); !(wP = gP.n()).done;) {
                        var jP = wP.value;
                        AP.add(jP)
                      }
                    } catch (yP) {
                      gP.e(yP)
                    } finally {
                      gP.f()
                    }
                  }
                } catch (yP) {
                  lP.e(yP)
                } finally {
                  lP.f()
                }
              } catch (zP) {
                KJ.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(SP.href, " (").concat(zP.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (yP) {
            fP.e(yP)
          } finally {
            fP.f()
          }
          if (!AP.size) return;
          var vP = Array.from(AP).join(", ");
          try {
            JP = PP.querySelectorAll(vP)
          } catch (pP) {}
        }
        return new Promise((function(PP, RP) {
          var AP = UJ(JP).filter(KA).map(dA),
            fP = wA("searchPseudoElements");
          HA(), Promise.all(AP).then((function() {
            fP(), ZA(), PP()
          })).catch((function() {
            fP(), ZA(), RP()
          }))
        }))
      }
    }
    var MA = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(PP) {
              return PP.pseudoElementsCallback = CA, PP
            }
          }
        },
        provides: function(PP) {
          PP.pseudoElements2svg = function(PP) {
            var JP = PP.node,
              RP = void 0 === JP ? hP : JP;
            KJ.searchPseudoElements && CA(RP)
          }
        }
      },
      UA = !1,
      tA = function(PP) {
        return PP.toLowerCase().split(" ").reduce((function(PP, JP) {
          var RP = JP.toLowerCase().split("-"),
            AP = RP[0],
            fP = RP.slice(1).join("-");
          if (AP && "h" === fP) return PP.flipX = !0, PP;
          if (AP && "v" === fP) return PP.flipY = !0, PP;
          if (fP = parseFloat(fP), isNaN(fP)) return PP;
          switch (AP) {
            case "grow":
              PP.size = PP.size + fP;
              break;
            case "shrink":
              PP.size = PP.size - fP;
              break;
            case "left":
              PP.x = PP.x - fP;
              break;
            case "right":
              PP.x = PP.x + fP;
              break;
            case "up":
              PP.y = PP.y - fP;
              break;
            case "down":
              PP.y = PP.y + fP;
              break;
            case "rotate":
              PP.rotate = PP.rotate + fP
          }
          return PP
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      bA = {
        mixout: function() {
          return {
            parse: {
              transform: function(PP) {
                return tA(PP)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(PP, JP) {
              var RP = JP.getAttribute("data-fa-transform");
              return RP && (PP.transform = tA(RP)), PP
            }
          }
        },
        provides: function(PP) {
          PP.generateAbstractTransformGrouping = function(PP) {
            var JP = PP.main,
              RP = PP.transform,
              AP = PP.containerWidth,
              fP = PP.iconWidth,
              sP = {
                transform: "translate(".concat(AP / 2, " 256)")
              },
              SP = "translate(".concat(32 * RP.x, ", ").concat(32 * RP.y, ") "),
              GP = "scale(".concat(RP.size / 16 * (RP.flipX ? -1 : 1), ", ").concat(RP.size / 16 * (RP.flipY ? -1 : 1), ") "),
              wP = "rotate(".concat(RP.rotate, " 0 0)"),
              IP = {
                outer: sP,
                inner: {
                  transform: "".concat(SP, " ").concat(GP, " ").concat(wP)
                },
                path: {
                  transform: "translate(".concat(fP / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: lP({}, IP.outer),
              children: [{
                tag: "g",
                attributes: lP({}, IP.inner),
                children: [{
                  tag: JP.icon.tag,
                  children: JP.icon.children,
                  attributes: lP(lP({}, JP.icon.attributes), IP.path)
                }]
              }]
            }
          }
        }
      },
      VA = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function EA(PP) {
      var JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return PP.attributes && (PP.attributes.fill || JP) && (PP.attributes.fill = "black"), PP
    }
    var uA = {
        hooks: function() {
          return {
            parseNodeAttributes: function(PP, JP) {
              var RP = JP.getAttribute("data-fa-mask"),
                AP = RP ? NR(RP.split(" ").map((function(PP) {
                  return PP.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return AP.prefix || (AP.prefix = OR()), PP.mask = AP, PP.maskId = JP.getAttribute("data-fa-mask-id"), PP
            }
          }
        },
        provides: function(PP) {
          PP.generateAbstractMask = function(PP) {
            var JP, RP = PP.children,
              AP = PP.attributes,
              fP = PP.main,
              sP = PP.mask,
              SP = PP.maskId,
              GP = PP.transform,
              wP = fP.width,
              IP = fP.icon,
              gP = sP.width,
              jP = sP.icon,
              vP = function(PP) {
                var JP = PP.transform,
                  RP = PP.containerWidth,
                  AP = PP.iconWidth,
                  fP = {
                    transform: "translate(".concat(RP / 2, " 256)")
                  },
                  sP = "translate(".concat(32 * JP.x, ", ").concat(32 * JP.y, ") "),
                  SP = "scale(".concat(JP.size / 16 * (JP.flipX ? -1 : 1), ", ").concat(JP.size / 16 * (JP.flipY ? -1 : 1), ") "),
                  GP = "rotate(".concat(JP.rotate, " 0 0)");
                return {
                  outer: fP,
                  inner: {
                    transform: "".concat(sP, " ").concat(SP, " ").concat(GP)
                  },
                  path: {
                    transform: "translate(".concat(AP / 2 * -1, " -256)")
                  }
                }
              }({
                transform: GP,
                containerWidth: gP,
                iconWidth: wP
              }),
              yP = {
                tag: "rect",
                attributes: lP(lP({}, VA), {}, {
                  fill: "white"
                })
              },
              zP = IP.children ? {
                children: IP.children.map(EA)
              } : {},
              pP = {
                tag: "g",
                attributes: lP({}, vP.inner),
                children: [EA(lP({
                  tag: IP.tag,
                  attributes: lP(lP({}, IP.attributes), vP.path)
                }, zP))]
              },
              xP = {
                tag: "g",
                attributes: lP({}, vP.outer),
                children: [pP]
              },
              LP = "mask-".concat(SP || MJ()),
              HP = "clip-".concat(SP || MJ()),
              ZP = {
                tag: "mask",
                attributes: lP(lP({}, VA), {}, {
                  id: LP,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [yP, xP]
              },
              nP = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: HP
                  },
                  children: (JP = jP, "g" === JP.tag ? JP.children : [JP])
                }, ZP]
              };
            return RP.push(nP, {
              tag: "rect",
              attributes: lP({
                fill: "currentColor",
                "clip-path": "url(#".concat(HP, ")"),
                mask: "url(#".concat(LP, ")")
              }, VA)
            }), {
              children: RP,
              attributes: AP
            }
          }
        }
      },
      Pf = {
        provides: function(PP) {
          var JP = !1;
          TP.matchMedia && (JP = TP.matchMedia("(prefers-reduced-motion: reduce)").matches), PP.missingIconAbstract = function() {
            var PP = [],
              RP = {
                fill: "currentColor"
              },
              AP = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            PP.push({
              tag: "path",
              attributes: lP(lP({}, RP), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var fP = lP(lP({}, AP), {}, {
                attributeName: "opacity"
              }),
              sP = {
                tag: "circle",
                attributes: lP(lP({}, RP), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return JP || sP.children.push({
              tag: "animate",
              attributes: lP(lP({}, AP), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: lP(lP({}, fP), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), PP.push(sP), PP.push({
              tag: "path",
              attributes: lP(lP({}, RP), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: JP ? [] : [{
                tag: "animate",
                attributes: lP(lP({}, fP), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), JP || PP.push({
              tag: "path",
              attributes: lP(lP({}, RP), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: lP(lP({}, fP), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: PP
            }
          }
        }
      };
    ! function(PP, JP) {
      var RP = JP.mixoutsTo;
      qR = PP, eR = {}, Object.keys(dR).forEach((function(PP) {
        -1 === KR.indexOf(PP) && delete dR[PP]
      })), qR.forEach((function(PP) {
        var JP = PP.mixout ? PP.mixout() : {};
        if (Object.keys(JP).forEach((function(PP) {
            "function" === typeof JP[PP] && (RP[PP] = JP[PP]), "object" === jP(JP[PP]) && Object.keys(JP[PP]).forEach((function(AP) {
              RP[PP] || (RP[PP] = {}), RP[PP][AP] = JP[PP][AP]
            }))
          })), PP.hooks) {
          var AP = PP.hooks();
          Object.keys(AP).forEach((function(PP) {
            eR[PP] || (eR[PP] = []), eR[PP].push(AP[PP])
          }))
        }
        PP.provides && PP.provides(dR)
      }))
    }([RR, OA, rA, XA, oA, MA, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              HA(), UA = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            DA(BR("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            nA && nA.disconnect()
          },
          watch: function(PP) {
            var JP = PP.observeMutationsRoot;
            UA ? ZA() : DA(BR("mutationObserverCallbacks", {
              observeMutationsRoot: JP
            }))
          }
        }
      }
    }, bA, uA, Pf, {
      hooks: function() {
        return {
          parseNodeAttributes: function(PP, JP) {
            var RP = JP.getAttribute("data-fa-symbol"),
              AP = null !== RP && ("" === RP || RP);
            return PP.symbol = AP, PP
          }
        }
      }
    }], {
      mixoutsTo: bR
    });
    var Jf = bR.noAuto,
      Rf = bR.config,
      Af = bR.library,
      ff = bR.dom,
      sf = bR.parse,
      Sf = bR.findIconDefinition,
      Gf = bR.toHtml,
      lf = bR.icon,
      wf = bR.layer,
      If = bR.text,
      gf = bR.counter
  },
  8867: PP => {
    PP.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);