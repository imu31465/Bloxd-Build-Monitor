/*! For license information please see 0vgmun.fa-renderer.c59336ce.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  8543: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      FontAwesomeIcon: () => pI
    });
    var WI = sI(8534),
      QI = sI(6619),
      TI = sI.n(QI),
      eI = sI(73);

    function gI(II, RI) {
      (null == RI || RI > II.length) && (RI = II.length);
      for (var sI = 0, WI = Array(RI); sI < RI; sI++) WI[sI] = II[sI];
      return WI
    }

    function MI(II, RI, sI) {
      return (RI = function(II) {
        var RI = function(II, RI) {
          if ("object" != typeof II || !II) return II;
          var sI = II[Symbol.toPrimitive];
          if (void 0 !== sI) {
            var WI = sI.call(II, RI || "default");
            if ("object" != typeof WI) return WI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RI ? String : Number)(II)
        }(II, "string");
        return "symbol" == typeof RI ? RI : RI + ""
      }(RI)) in II ? Object.defineProperty(II, RI, {
        value: sI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[RI] = sI, II
    }

    function OI(II, RI) {
      var sI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var WI = Object.getOwnPropertySymbols(II);
        RI && (WI = WI.filter((function(RI) {
          return Object.getOwnPropertyDescriptor(II, RI).enumerable
        }))), sI.push.apply(sI, WI)
      }
      return sI
    }

    function lI(II) {
      for (var RI = 1; RI < arguments.length; RI++) {
        var sI = null != arguments[RI] ? arguments[RI] : {};
        RI % 2 ? OI(Object(sI), !0).forEach((function(RI) {
          MI(II, RI, sI[RI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(sI)) : OI(Object(sI)).forEach((function(RI) {
          Object.defineProperty(II, RI, Object.getOwnPropertyDescriptor(sI, RI))
        }))
      }
      return II
    }

    function AI(II, RI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, RI) {
        var sI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != sI) {
          var WI, QI, TI, eI, gI = [],
            MI = !0,
            OI = !1;
          try {
            if (TI = (sI = sI.call(II)).next, 0 === RI) {
              if (Object(sI) !== sI) return;
              MI = !1
            } else
              for (; !(MI = (WI = TI.call(sI)).done) && (gI.push(WI.value), gI.length !== RI); MI = !0);
          } catch (II) {
            OI = !0, QI = II
          } finally {
            try {
              if (!MI && null != sI.return && (eI = sI.return(), Object(eI) !== eI)) return
            } finally {
              if (OI) throw QI
            }
          }
          return gI
        }
      }(II, RI) || JI(II, RI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cI(II) {
      return function(II) {
        if (Array.isArray(II)) return gI(II)
      }(II) || function(II) {
        if ("undefined" != typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || JI(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zI(II) {
      return zI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, zI(II)
    }

    function JI(II, RI) {
      if (II) {
        if ("string" == typeof II) return gI(II, RI);
        var sI = {}.toString.call(II).slice(8, -1);
        return "Object" === sI && II.constructor && (sI = II.constructor.name), "Map" === sI || "Set" === sI ? Array.from(II) : "Arguments" === sI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(sI) ? gI(II, RI) : void 0
      }
    }
    var qI;
    try {
      var XI = sI(8551);
      qI = XI.version
    } catch (KI) {
      qI = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function wI(II) {
      var RI = II.beat,
        sI = II.fade,
        WI = II.beatFade,
        QI = II.bounce,
        TI = II.shake,
        eI = II.flash,
        gI = II.spin,
        OI = II.spinPulse,
        lI = II.spinReverse,
        cI = II.pulse,
        zI = II.fixedWidth,
        JI = II.inverse,
        XI = II.border,
        wI = II.listItem,
        EI = II.flip,
        kI = II.size,
        bI = II.rotation,
        xI = II.pull,
        SI = II.swapOpacity,
        HI = II.rotateBy,
        pI = II.widthAuto,
        vI = function(II, RI) {
          for (var sI = AI(II.split("-"), 2), WI = sI[0], QI = sI[1], TI = AI(RI.split("-"), 2), eI = TI[0], gI = TI[1], MI = WI.split("."), OI = eI.split("."), lI = 0; lI < Math.max(MI.length, OI.length); lI++) {
            var cI = MI[lI] || "0",
              zI = OI[lI] || "0",
              JI = parseInt(cI, 10),
              qI = parseInt(zI, 10);
            if (JI !== qI) return JI > qI
          }
          for (var XI = 0; XI < Math.max(MI.length, OI.length); XI++) {
            var wI = MI[XI] || "0",
              EI = OI[XI] || "0";
            if (wI !== EI && wI.length !== EI.length) return wI.length < EI.length
          }
          return !(QI && !gI)
        }(qI, "7.0.0"),
        KI = MI(MI(MI(MI(MI(MI({
          "fa-beat": RI,
          "fa-fade": sI,
          "fa-beat-fade": WI,
          "fa-bounce": QI,
          "fa-shake": TI,
          "fa-flash": eI,
          "fa-spin": gI,
          "fa-spin-reverse": lI,
          "fa-spin-pulse": OI,
          "fa-pulse": cI,
          "fa-fw": zI,
          "fa-inverse": JI,
          "fa-border": XI,
          "fa-li": wI,
          "fa-flip": !0 === EI,
          "fa-flip-horizontal": "horizontal" === EI || "both" === EI,
          "fa-flip-vertical": "vertical" === EI || "both" === EI
        }, "fa-".concat(kI), "undefined" !== typeof kI && null !== kI), "fa-rotate-".concat(bI), "undefined" !== typeof bI && null !== bI && 0 !== bI), "fa-pull-".concat(xI), "undefined" !== typeof xI && null !== xI), "fa-swap-opacity", SI), "fa-rotate-by", vI && HI), "fa-width-auto", vI && pI);
      return Object.keys(KI).map((function(II) {
        return KI[II] ? II : null
      })).filter((function(II) {
        return II
      }))
    }

    function EI(II) {
      return RI = II, (RI -= 0) === RI ? II : (II = II.replace(/[\-_\s]+(.)?/g, (function(II, RI) {
        return RI ? RI.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + II.substr(1);
      var RI
    }
    var kI = ["style"];
    var bI = !1;
    try {
      bI = !0
    } catch (KI) {}

    function xI(II) {
      return II && "object" === zI(II) && II.prefix && II.iconName && II.icon ? II : WI.parse.icon ? WI.parse.icon(II) : null === II ? null : II && "object" === zI(II) && II.prefix && II.iconName ? II : Array.isArray(II) && 2 === II.length ? {
        prefix: II[0],
        iconName: II[1]
      } : "string" === typeof II ? {
        prefix: "fas",
        iconName: II
      } : void 0
    }

    function SI(II, RI) {
      return Array.isArray(RI) && RI.length > 0 || !Array.isArray(RI) && RI ? MI({}, II, RI) : {}
    }
    var HI = {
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
      pI = eI.forwardRef((function(II, RI) {
        var sI = lI(lI({}, HI), II),
          QI = sI.icon,
          TI = sI.mask,
          eI = sI.symbol,
          gI = sI.className,
          MI = sI.title,
          OI = sI.titleId,
          AI = sI.maskId,
          zI = xI(QI),
          JI = SI("classes", [].concat(cI(wI(sI)), cI((gI || "").split(" ")))),
          qI = SI("transform", "string" === typeof sI.transform ? WI.parse.transform(sI.transform) : sI.transform),
          XI = SI("mask", xI(TI)),
          EI = (0, WI.icon)(zI, lI(lI(lI(lI({}, JI), qI), XI), {}, {
            symbol: eI,
            title: MI,
            titleId: OI,
            maskId: AI
          }));
        if (!EI) return function() {
          var II;
          !bI && console && "function" === typeof console.error && (II = console).error.apply(II, arguments)
        }("Could not find icon", zI), null;
        var kI = EI.abstract,
          pI = {
            ref: RI
          };
        return Object.keys(sI).forEach((function(II) {
          HI.hasOwnProperty(II) || (pI[II] = sI[II])
        })), vI(kI[0], pI)
      }));
    pI.displayName = "FontAwesomeIcon", pI.propTypes = {
      beat: TI().bool,
      border: TI().bool,
      beatFade: TI().bool,
      bounce: TI().bool,
      className: TI().string,
      fade: TI().bool,
      flash: TI().bool,
      mask: TI().oneOfType([TI().object, TI().array, TI().string]),
      maskId: TI().string,
      fixedWidth: TI().bool,
      inverse: TI().bool,
      flip: TI().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: TI().oneOfType([TI().object, TI().array, TI().string]),
      listItem: TI().bool,
      pull: TI().oneOf(["right", "left"]),
      pulse: TI().bool,
      rotation: TI().oneOf([0, 90, 180, 270]),
      rotateBy: TI().bool,
      shake: TI().bool,
      size: TI().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: TI().bool,
      spinPulse: TI().bool,
      spinReverse: TI().bool,
      symbol: TI().oneOfType([TI().bool, TI().string]),
      title: TI().string,
      titleId: TI().string,
      transform: TI().oneOfType([TI().string, TI().object]),
      swapOpacity: TI().bool,
      widthAuto: TI().bool
    };
    var vI = function II(RI, sI) {
      var WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof sI) return sI;
      var QI = (sI.children || []).map((function(sI) {
          return II(RI, sI)
        })),
        TI = Object.keys(sI.attributes || {}).reduce((function(II, RI) {
          var WI = sI.attributes[RI];
          switch (RI) {
            case "class":
              II.attrs.className = WI, delete sI.attributes.class;
              break;
            case "style":
              II.attrs.style = WI.split(";").map((function(II) {
                return II.trim()
              })).filter((function(II) {
                return II
              })).reduce((function(II, RI) {
                var sI, WI = RI.indexOf(":"),
                  QI = EI(RI.slice(0, WI)),
                  TI = RI.slice(WI + 1).trim();
                return QI.startsWith("webkit") ? II[(sI = QI, sI.charAt(0).toUpperCase() + sI.slice(1))] = TI : II[QI] = TI, II
              }), {});
              break;
            default:
              0 === RI.indexOf("aria-") || 0 === RI.indexOf("data-") ? II.attrs[RI.toLowerCase()] = WI : II.attrs[EI(RI)] = WI
          }
          return II
        }), {
          attrs: {}
        }),
        eI = WI.style,
        gI = void 0 === eI ? {} : eI,
        MI = function(II, RI) {
          if (null == II) return {};
          var sI, WI, QI = function(II, RI) {
            if (null == II) return {};
            var sI = {};
            for (var WI in II)
              if ({}.hasOwnProperty.call(II, WI)) {
                if (-1 !== RI.indexOf(WI)) continue;
                sI[WI] = II[WI]
              } return sI
          }(II, RI);
          if (Object.getOwnPropertySymbols) {
            var TI = Object.getOwnPropertySymbols(II);
            for (WI = 0; WI < TI.length; WI++) sI = TI[WI], -1 === RI.indexOf(sI) && {}.propertyIsEnumerable.call(II, sI) && (QI[sI] = II[sI])
          }
          return QI
        }(WI, kI);
      return TI.attrs.style = lI(lI({}, TI.attrs.style), gI), RI.apply(void 0, [sI.tag, lI(lI({}, TI.attrs), MI)].concat(cI(QI)))
    }.bind(null, eI.createElement)
  },
  6624: (II, RI, sI) => {
    var WI = sI(6633);

    function QI() {}

    function TI() {}
    TI.resetWarningCache = QI, II.exports = function() {
      function II(II, RI, sI, QI, TI, eI) {
        if (eI !== WI) {
          var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gI.name = "Invariant Violation", gI
        }
      }

      function RI() {
        return II
      }
      II.isRequired = II;
      var sI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: RI,
        element: II,
        elementType: II,
        instanceOf: RI,
        node: II,
        objectOf: RI,
        oneOf: RI,
        oneOfType: RI,
        shape: RI,
        exact: RI,
        checkPropTypes: TI,
        resetWarningCache: QI
      };
      return sI.PropTypes = sI, sI
    }
  },
  6619: (II, RI, sI) => {
    II.exports = sI(6624)()
  },
  6633: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8534: (II, RI, sI) => {
    function WI(II, RI) {
      (null == RI || RI > II.length) && (RI = II.length);
      for (var sI = 0, WI = Array(RI); sI < RI; sI++) WI[sI] = II[sI];
      return WI
    }

    function QI(II, RI) {
      for (var sI = 0; sI < RI.length; sI++) {
        var WI = RI[sI];
        WI.enumerable = WI.enumerable || !1, WI.configurable = !0, "value" in WI && (WI.writable = !0), Object.defineProperty(II, AI(WI.key), WI)
      }
    }

    function TI(II, RI) {
      var sI = "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
      if (!sI) {
        if (Array.isArray(II) || (sI = zI(II)) || RI && II && "number" == typeof II.length) {
          sI && (II = sI);
          var WI = 0,
            QI = function() {};
          return {
            s: QI,
            n: function() {
              return WI >= II.length ? {
                done: !0
              } : {
                done: !1,
                value: II[WI++]
              }
            },
            e: function(II) {
              throw II
            },
            f: QI
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var TI, eI = !0,
        gI = !1;
      return {
        s: function() {
          sI = sI.call(II)
        },
        n: function() {
          var II = sI.next();
          return eI = II.done, II
        },
        e: function(II) {
          gI = !0, TI = II
        },
        f: function() {
          try {
            eI || null == sI.return || sI.return()
          } finally {
            if (gI) throw TI
          }
        }
      }
    }

    function eI(II, RI, sI) {
      return (RI = AI(RI)) in II ? Object.defineProperty(II, RI, {
        value: sI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[RI] = sI, II
    }

    function gI(II, RI) {
      var sI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var WI = Object.getOwnPropertySymbols(II);
        RI && (WI = WI.filter((function(RI) {
          return Object.getOwnPropertyDescriptor(II, RI).enumerable
        }))), sI.push.apply(sI, WI)
      }
      return sI
    }

    function MI(II) {
      for (var RI = 1; RI < arguments.length; RI++) {
        var sI = null != arguments[RI] ? arguments[RI] : {};
        RI % 2 ? gI(Object(sI), !0).forEach((function(RI) {
          eI(II, RI, sI[RI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(sI)) : gI(Object(sI)).forEach((function(RI) {
          Object.defineProperty(II, RI, Object.getOwnPropertyDescriptor(sI, RI))
        }))
      }
      return II
    }

    function OI(II, RI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, RI) {
        var sI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != sI) {
          var WI, QI, TI, eI, gI = [],
            MI = !0,
            OI = !1;
          try {
            if (TI = (sI = sI.call(II)).next, 0 === RI) {
              if (Object(sI) !== sI) return;
              MI = !1
            } else
              for (; !(MI = (WI = TI.call(sI)).done) && (gI.push(WI.value), gI.length !== RI); MI = !0);
          } catch (II) {
            OI = !0, QI = II
          } finally {
            try {
              if (!MI && null != sI.return && (eI = sI.return(), Object(eI) !== eI)) return
            } finally {
              if (OI) throw QI
            }
          }
          return gI
        }
      }(II, RI) || zI(II, RI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lI(II) {
      return function(II) {
        if (Array.isArray(II)) return WI(II)
      }(II) || function(II) {
        if ("undefined" != typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || zI(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AI(II) {
      var RI = function(II, RI) {
        if ("object" != typeof II || !II) return II;
        var sI = II[Symbol.toPrimitive];
        if (void 0 !== sI) {
          var WI = sI.call(II, RI || "default");
          if ("object" != typeof WI) return WI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RI ? String : Number)(II)
      }(II, "string");
      return "symbol" == typeof RI ? RI : RI + ""
    }

    function cI(II) {
      return cI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, cI(II)
    }

    function zI(II, RI) {
      if (II) {
        if ("string" == typeof II) return WI(II, RI);
        var sI = {}.toString.call(II).slice(8, -1);
        return "Object" === sI && II.constructor && (sI = II.constructor.name), "Map" === sI || "Set" === sI ? Array.from(II) : "Arguments" === sI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(sI) ? WI(II, RI) : void 0
      }
    }
    sI.r(RI), sI.d(RI, {
      api: () => ys,
      config: () => QQ,
      counter: () => zQ,
      dom: () => eQ,
      findIconDefinition: () => MQ,
      icon: () => lQ,
      layer: () => AQ,
      library: () => TQ,
      noAuto: () => WQ,
      parse: () => gQ,
      text: () => cQ,
      toHtml: () => OQ
    });
    var JI = function() {},
      qI = {},
      XI = {},
      wI = null,
      EI = {
        mark: JI,
        measure: JI
      };
    try {
      "undefined" !== typeof window && (qI = window), "undefined" !== typeof document && (XI = document), "undefined" !== typeof MutationObserver && (wI = MutationObserver), "undefined" !== typeof performance && (EI = performance)
    } catch (YI) {}
    var kI, bI, xI = (qI.navigator || {}).userAgent,
      SI = void 0 === xI ? "" : xI,
      HI = qI,
      pI = XI,
      vI = wI,
      KI = EI,
      rI = (HI.document, !!pI.documentElement && !!pI.head && "function" === typeof pI.addEventListener && "function" === typeof pI.createElement),
      dI = ~SI.indexOf("MSIE") || ~SI.indexOf("Trident/"),
      jI = {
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
      nI = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      ZI = "classic",
      LI = "duotone",
      CI = "sharp",
      FI = "sharp-duotone",
      iI = "chisel",
      mI = "etch",
      VI = "graphite",
      DI = "jelly",
      BI = "jelly-duo",
      tI = "jelly-fill",
      fI = "notdog",
      YI = "notdog-duo",
      UI = "slab",
      GI = "slab-press",
      uI = "thumbprint",
      NI = "utility",
      aI = "utility-duo",
      oI = "utility-fill",
      PI = "whiteboard",
      yI = [ZI, LI, CI, FI, iI, mI, VI, DI, BI, tI, fI, YI, UI, GI, uI, NI, aI, oI, PI],
      hI = (eI(eI(eI(eI(eI(eI(eI(eI(eI(eI(kI = {}, ZI, "Classic"), LI, "Duotone"), CI, "Sharp"), FI, "Sharp Duotone"), iI, "Chisel"), mI, "Etch"), VI, "Graphite"), DI, "Jelly"), BI, "Jelly Duo"), tI, "Jelly Fill"), eI(eI(eI(eI(eI(eI(eI(eI(eI(kI, fI, "Notdog"), YI, "Notdog Duo"), UI, "Slab"), GI, "Slab Press"), uI, "Thumbprint"), NI, "Utility"), aI, "Utility Duo"), oI, "Utility Fill"), PI, "Whiteboard"), new Map([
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
      IR = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      RR = {
        fak: "kit",
        "fa-kit": "kit"
      },
      sR = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      WR = (eI(eI({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      QR = {
        "kit-duotone": "fakd"
      },
      TR = "duotone-group",
      eR = "swap-opacity",
      gR = "primary",
      MR = "secondary",
      OR = (eI(eI(eI(eI(eI(eI(eI(eI(eI(eI(bI = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), eI(eI(eI(eI(eI(eI(eI(eI(eI(bI, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), eI(eI({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      lR = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      AR = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      cR = AR.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      zR = [].concat(lI(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", TR, eR, gR, MR]).concat(AR.map((function(II) {
        return "".concat(II, "x")
      }))).concat(cR.map((function(II) {
        return "w-".concat(II)
      }))),
      JR = "___FONT_AWESOME___",
      qR = "svg-inline--fa",
      XR = "data-fa-i2svg",
      wR = "data-fa-pseudo-element",
      ER = "data-prefix",
      kR = "data-icon",
      bR = "fontawesome-i2svg",
      xR = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      SR = ["::before", "::after", ":before", ":after"],
      HR = function() {
        try {
          return !0
        } catch (II) {
          return !1
        }
      }();

    function pR(II) {
      return new Proxy(II, {
        get: function(II, RI) {
          return RI in II ? II[RI] : II[ZI]
        }
      })
    }
    var vR = MI({}, jI);
    vR[ZI] = MI(MI(MI(MI({}, {
      "fa-duotone": "duotone"
    }), jI[ZI]), RR), sR);
    var KR = pR(vR),
      rR = MI({}, {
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
    rR[ZI] = MI(MI(MI(MI({}, {
      duotone: "fad"
    }), rR[ZI]), WR), QR);
    var dR = pR(rR),
      jR = MI({}, OR);
    jR[ZI] = MI(MI({}, jR[ZI]), {
      fak: "fa-kit"
    });
    var nR = pR(jR),
      ZR = MI({}, {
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
    ZR[ZI] = MI(MI({}, ZR[ZI]), {
      "fa-kit": "fak"
    });
    pR(ZR);
    var LR = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      CR = "fa-layers-text",
      FR = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      iR = (pR(MI({}, {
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
      VR = [].concat(lI(["kit"]), lI(zR)),
      DR = HI.FontAwesomeConfig || {};
    if (pI && "function" === typeof pI.querySelector) {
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
      ].forEach((function(II) {
        var RI = OI(II, 2),
          sI = RI[0],
          WI = RI[1],
          QI = function(II) {
            return "" === II || "false" !== II && ("true" === II || II)
          }(function(II) {
            var RI = pI.querySelector("script[" + II + "]");
            if (RI) return RI.getAttribute(II)
          }(sI));
        void 0 !== QI && null !== QI && (DR[WI] = QI)
      }))
    }
    var BR = {
      styleDefault: "solid",
      familyDefault: ZI,
      cssPrefix: "fa",
      replacementClass: qR,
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
    DR.familyPrefix && (DR.cssPrefix = DR.familyPrefix);
    var tR = MI(MI({}, BR), DR);
    tR.autoReplaceSvg || (tR.observeMutations = !1);
    var fR = {};
    Object.keys(BR).forEach((function(II) {
      Object.defineProperty(fR, II, {
        enumerable: !0,
        set: function(RI) {
          tR[II] = RI, YR.forEach((function(II) {
            return II(fR)
          }))
        },
        get: function() {
          return tR[II]
        }
      })
    })), Object.defineProperty(fR, "familyPrefix", {
      enumerable: !0,
      set: function(II) {
        tR.cssPrefix = II, YR.forEach((function(II) {
          return II(fR)
        }))
      },
      get: function() {
        return tR.cssPrefix
      }
    }), HI.FontAwesomeConfig = fR;
    var YR = [];
    var UR = 16,
      GR = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function uR() {
      for (var II = 12, RI = ""; II-- > 0;) RI += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return RI
    }

    function NR(II) {
      for (var RI = [], sI = (II || []).length >>> 0; sI--;) RI[sI] = II[sI];
      return RI
    }

    function aR(II) {
      return II.classList ? NR(II.classList) : (II.getAttribute("class") || "").split(" ").filter((function(II) {
        return II
      }))
    }

    function oR(II) {
      return "".concat(II).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function PR(II) {
      return Object.keys(II || {}).reduce((function(RI, sI) {
        return RI + "".concat(sI, ": ").concat(II[sI].trim(), ";")
      }), "")
    }

    function yR(II) {
      return II.size !== GR.size || II.x !== GR.x || II.y !== GR.y || II.rotate !== GR.rotate || II.flipX || II.flipY
    }

    function hR() {
      var II = "fa",
        RI = qR,
        sI = fR.cssPrefix,
        WI = fR.replacementClass,
        QI = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (sI !== II || WI !== RI) {
        var TI = new RegExp("\\.".concat(II, "\\-"), "g"),
          eI = new RegExp("\\--".concat(II, "\\-"), "g"),
          gI = new RegExp("\\.".concat(RI), "g");
        QI = QI.replace(TI, ".".concat(sI, "-")).replace(eI, "--".concat(sI, "-")).replace(gI, ".".concat(WI))
      }
      return QI
    }
    var Is = !1;

    function Rs() {
      fR.autoAddCss && !Is && (! function(II) {
        if (II && rI) {
          var RI = pI.createElement("style");
          RI.setAttribute("type", "text/css"), RI.innerHTML = II;
          for (var sI = pI.head.childNodes, WI = null, QI = sI.length - 1; QI > -1; QI--) {
            var TI = sI[QI],
              eI = (TI.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(eI) > -1 && (WI = TI)
          }
          pI.head.insertBefore(RI, WI)
        }
      }(hR()), Is = !0)
    }
    var ss = {
        mixout: function() {
          return {
            dom: {
              css: hR,
              insertCss: Rs
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Rs()
            },
            beforeI2svg: function() {
              Rs()
            }
          }
        }
      },
      Ws = HI || {};
    Ws[JR] || (Ws[JR] = {}), Ws[JR].styles || (Ws[JR].styles = {}), Ws[JR].hooks || (Ws[JR].hooks = {}), Ws[JR].shims || (Ws[JR].shims = []);
    var Qs = Ws[JR],
      Ts = [],
      es = function() {
        pI.removeEventListener("DOMContentLoaded", es), gs = 1, Ts.map((function(II) {
          return II()
        }))
      },
      gs = !1;

    function Ms(II) {
      var RI = II.tag,
        sI = II.attributes,
        WI = void 0 === sI ? {} : sI,
        QI = II.children,
        TI = void 0 === QI ? [] : QI;
      return "string" === typeof II ? oR(II) : "<".concat(RI, " ").concat(function(II) {
        return Object.keys(II || {}).reduce((function(RI, sI) {
          return RI + "".concat(sI, '="').concat(oR(II[sI]), '" ')
        }), "").trim()
      }(WI), ">").concat(TI.map(Ms).join(""), "</").concat(RI, ">")
    }

    function Os(II, RI, sI) {
      if (II && II[RI] && II[RI][sI]) return {
        prefix: RI,
        iconName: sI,
        icon: II[RI][sI]
      }
    }
    rI && ((gs = (pI.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(pI.readyState)) || pI.addEventListener("DOMContentLoaded", es));
    var ls = function(II, RI, sI, WI) {
      var QI, TI, eI, gI = Object.keys(II),
        MI = gI.length,
        OI = void 0 !== WI ? function(II, RI) {
          return function(sI, WI, QI, TI) {
            return II.call(RI, sI, WI, QI, TI)
          }
        }(RI, WI) : RI;
      for (void 0 === sI ? (QI = 1, eI = II[gI[0]]) : (QI = 0, eI = sI); QI < MI; QI++) eI = OI(eI, II[TI = gI[QI]], TI, II);
      return eI
    };

    function As(II) {
      return 1 !== lI(II).length ? null : II.codePointAt(0).toString(16)
    }

    function cs(II) {
      return Object.keys(II).reduce((function(RI, sI) {
        var WI = II[sI];
        return !!WI.icon ? RI[WI.iconName] = WI.icon : RI[sI] = WI, RI
      }), {})
    }

    function zs(II, RI) {
      var sI = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        WI = void 0 !== sI && sI,
        QI = cs(RI);
      "function" !== typeof Qs.hooks.addPack || WI ? Qs.styles[II] = MI(MI({}, Qs.styles[II] || {}), QI) : Qs.hooks.addPack(II, cs(RI)), "fas" === II && zs("fa", RI)
    }
    var qs = Qs.styles,
      Xs = Qs.shims,
      ws = Object.keys(nR),
      Es = ws.reduce((function(II, RI) {
        return II[RI] = Object.keys(nR[RI]), II
      }), {}),
      ks = null,
      bs = {},
      xs = {},
      Ss = {},
      Hs = {},
      ps = {};

    function vs(II, RI) {
      var sI, WI = RI.split("-"),
        QI = WI[0],
        TI = WI.slice(1).join("-");
      return QI !== II || "" === TI || (sI = TI, ~VR.indexOf(sI)) ? null : TI
    }
    var Ks, rs = function() {
      var II = function(II) {
        return ls(qs, (function(RI, sI, WI) {
          return RI[WI] = ls(sI, II, {}), RI
        }), {})
      };
      bs = II((function(II, RI, sI) {
        (RI[3] && (II[RI[3]] = sI), RI[2]) && RI[2].filter((function(II) {
          return "number" === typeof II
        })).forEach((function(RI) {
          II[RI.toString(16)] = sI
        }));
        return II
      })), xs = II((function(II, RI, sI) {
        (II[sI] = sI, RI[2]) && RI[2].filter((function(II) {
          return "string" === typeof II
        })).forEach((function(RI) {
          II[RI] = sI
        }));
        return II
      })), ps = II((function(II, RI, sI) {
        var WI = RI[2];
        return II[sI] = sI, WI.forEach((function(RI) {
          II[RI] = sI
        })), II
      }));
      var RI = "far" in qs || fR.autoFetchSvg,
        sI = ls(Xs, (function(II, sI) {
          var WI = sI[0],
            QI = sI[1],
            TI = sI[2];
          return "far" !== QI || RI || (QI = "fas"), "string" === typeof WI && (II.names[WI] = {
            prefix: QI,
            iconName: TI
          }), "number" === typeof WI && (II.unicodes[WI.toString(16)] = {
            prefix: QI,
            iconName: TI
          }), II
        }), {
          names: {},
          unicodes: {}
        });
      Ss = sI.names, Hs = sI.unicodes, ks = Cs(fR.styleDefault, {
        family: fR.familyDefault
      })
    };

    function ds(II, RI) {
      return (bs[II] || {})[RI]
    }

    function ns(II, RI) {
      return (ps[II] || {})[RI]
    }

    function Zs(II) {
      return Ss[II] || {
        prefix: null,
        iconName: null
      }
    }

    function Ls() {
      return ks
    }
    Ks = function(II) {
      ks = Cs(II.styleDefault, {
        family: fR.familyDefault
      })
    }, YR.push(Ks), rs();

    function Cs(II) {
      var RI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        sI = void 0 === RI ? ZI : RI,
        WI = KR[sI][II];
      if (sI === LI && !II) return "fad";
      var QI = dR[sI][II] || dR[sI][WI],
        TI = II in Qs.styles ? II : null;
      return QI || TI || null
    }

    function Fs(II) {
      return II.sort().filter((function(II, RI, sI) {
        return sI.indexOf(II) === RI
      }))
    }
    var is = lR.concat(IR);

    function ms(II) {
      var RI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        sI = void 0 !== RI && RI,
        WI = null,
        QI = Fs(II.filter((function(II) {
          return is.includes(II)
        }))),
        TI = Fs(II.filter((function(II) {
          return !is.includes(II)
        }))),
        eI = OI(QI.filter((function(II) {
          return WI = II, !nI.includes(II)
        })), 1)[0],
        gI = void 0 === eI ? null : eI,
        lI = function(II) {
          var RI = ZI,
            sI = ws.reduce((function(II, RI) {
              return II[RI] = "".concat(fR.cssPrefix, "-").concat(RI), II
            }), {});
          return yI.forEach((function(WI) {
            (II.includes(sI[WI]) || II.some((function(II) {
              return Es[WI].includes(II)
            }))) && (RI = WI)
          })), RI
        }(QI),
        AI = MI(MI({}, function(II) {
          var RI = [],
            sI = null;
          return II.forEach((function(II) {
            var WI = vs(fR.cssPrefix, II);
            WI ? sI = WI : II && RI.push(II)
          })), {
            iconName: sI,
            rest: RI
          }
        }(TI)), {}, {
          prefix: Cs(gI, {
            family: lI
          })
        });
      return MI(MI(MI({}, AI), function(II) {
        var RI = II.values,
          sI = II.family,
          WI = II.canonical,
          QI = II.givenPrefix,
          TI = void 0 === QI ? "" : QI,
          eI = II.styles,
          gI = void 0 === eI ? {} : eI,
          MI = II.config,
          OI = void 0 === MI ? {} : MI,
          lI = sI === LI,
          AI = RI.includes("fa-duotone") || RI.includes("fad"),
          cI = "duotone" === OI.familyDefault,
          zI = "fad" === WI.prefix || "fa-duotone" === WI.prefix;
        !lI && (AI || cI || zI) && (WI.prefix = "fad");
        (RI.includes("fa-brands") || RI.includes("fab")) && (WI.prefix = "fab");
        if (!WI.prefix && Vs.includes(sI)) {
          if (Object.keys(gI).find((function(II) {
              return Ds.includes(II)
            })) || OI.autoFetchSvg) {
            var JI = hI.get(sI).defaultShortPrefixId;
            WI.prefix = JI, WI.iconName = ns(WI.prefix, WI.iconName) || WI.iconName
          }
        }
        "fa" !== WI.prefix && "fa" !== TI || (WI.prefix = Ls() || "fas");
        return WI
      }({
        values: II,
        family: lI,
        styles: qs,
        config: fR,
        canonical: AI,
        givenPrefix: WI
      })), function(II, RI, sI) {
        var WI = sI.prefix,
          QI = sI.iconName;
        if (II || !WI || !QI) return {
          prefix: WI,
          iconName: QI
        };
        var TI = "fa" === RI ? Zs(QI) : {},
          eI = ns(WI, QI);
        QI = TI.iconName || eI || QI, "far" !== (WI = TI.prefix || WI) || qs.far || !qs.fas || fR.autoFetchSvg || (WI = "fas");
        return {
          prefix: WI,
          iconName: QI
        }
      }(sI, WI, AI))
    }
    var Vs = yI.filter((function(II) {
        return II !== ZI || II !== LI
      })),
      Ds = Object.keys(OR).filter((function(II) {
        return II !== ZI
      })).map((function(II) {
        return Object.keys(OR[II])
      })).flat();
    var Bs = function() {
        return function(II, RI, sI) {
          return RI && QI(II.prototype, RI), sI && QI(II, sI), Object.defineProperty(II, "prototype", {
            writable: !1
          }), II
        }((function II() {
          ! function(II, RI) {
            if (!(II instanceof RI)) throw new TypeError("Cannot call a class as a function")
          }(this, II), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var II = this, RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
            var QI = sI.reduce(this._pullDefinitions, {});
            Object.keys(QI).forEach((function(RI) {
              II.definitions[RI] = MI(MI({}, II.definitions[RI] || {}), QI[RI]), zs(RI, QI[RI]);
              var sI = nR[ZI][RI];
              sI && zs(sI, QI[RI]), rs()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(II, RI) {
            var sI = RI.prefix && RI.iconName && RI.icon ? {
              0: RI
            } : RI;
            return Object.keys(sI).map((function(RI) {
              var WI = sI[RI],
                QI = WI.prefix,
                TI = WI.iconName,
                eI = WI.icon,
                gI = eI[2];
              II[QI] || (II[QI] = {}), gI.length > 0 && gI.forEach((function(RI) {
                "string" === typeof RI && (II[QI][RI] = eI)
              })), II[QI][TI] = eI
            })), II
          }
        }])
      }(),
      ts = [],
      fs = {},
      Ys = {},
      Us = Object.keys(Ys);

    function Gs(II, RI) {
      for (var sI = arguments.length, WI = new Array(sI > 2 ? sI - 2 : 0), QI = 2; QI < sI; QI++) WI[QI - 2] = arguments[QI];
      return (fs[II] || []).forEach((function(II) {
        RI = II.apply(null, [RI].concat(WI))
      })), RI
    }

    function us(II) {
      for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
      (fs[II] || []).forEach((function(II) {
        II.apply(null, sI)
      }))
    }

    function Ns() {
      var II = arguments[0],
        RI = Array.prototype.slice.call(arguments, 1);
      return Ys[II] ? Ys[II].apply(null, RI) : void 0
    }

    function as(II) {
      "fa" === II.prefix && (II.prefix = "fas");
      var RI = II.iconName,
        sI = II.prefix || Ls();
      if (RI) return RI = ns(sI, RI) || RI, Os(os.definitions, sI, RI) || Os(Qs.styles, sI, RI)
    }
    var os = new Bs,
      Ps = {
        i2svg: function() {
          var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return rI ? (us("beforeI2svg", II), Ns("pseudoElements2svg", II), Ns("i2svg", II)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var II, RI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            sI = RI.autoReplaceSvgRoot;
          !1 === fR.autoReplaceSvg && (fR.autoReplaceSvg = !0), fR.observeMutations = !0, II = function() {
            hs({
              autoReplaceSvgRoot: sI
            }), us("watch", RI)
          }, rI && (gs ? setTimeout(II, 0) : Ts.push(II))
        }
      },
      ys = {
        noAuto: function() {
          fR.autoReplaceSvg = !1, fR.observeMutations = !1, us("noAuto")
        },
        config: fR,
        dom: Ps,
        parse: {
          icon: function(II) {
            if (null === II) return null;
            if ("object" === cI(II) && II.prefix && II.iconName) return {
              prefix: II.prefix,
              iconName: ns(II.prefix, II.iconName) || II.iconName
            };
            if (Array.isArray(II) && 2 === II.length) {
              var RI = 0 === II[1].indexOf("fa-") ? II[1].slice(3) : II[1],
                sI = Cs(II[0]);
              return {
                prefix: sI,
                iconName: ns(sI, RI) || RI
              }
            }
            if ("string" === typeof II && (II.indexOf("".concat(fR.cssPrefix, "-")) > -1 || II.match(LR))) {
              var WI = ms(II.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: WI.prefix || Ls(),
                iconName: ns(WI.prefix, WI.iconName) || WI.iconName
              }
            }
            if ("string" === typeof II) {
              var QI = Ls();
              return {
                prefix: QI,
                iconName: ns(QI, II) || II
              }
            }
          }
        },
        library: os,
        findIconDefinition: as,
        toHtml: Ms
      },
      hs = function() {
        var II = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          RI = void 0 === II ? pI : II;
        (Object.keys(Qs.styles).length > 0 || fR.autoFetchSvg) && rI && fR.autoReplaceSvg && ys.dom.i2svg({
          node: RI
        })
      };

    function IW(II, RI) {
      return Object.defineProperty(II, "abstract", {
        get: RI
      }), Object.defineProperty(II, "html", {
        get: function() {
          return II.abstract.map((function(II) {
            return Ms(II)
          }))
        }
      }), Object.defineProperty(II, "node", {
        get: function() {
          if (rI) {
            var RI = pI.createElement("div");
            return RI.innerHTML = II.html, RI.children
          }
        }
      }), II
    }

    function RW(II) {
      var RI = II.icons,
        sI = RI.main,
        WI = RI.mask,
        QI = II.prefix,
        TI = II.iconName,
        eI = II.transform,
        gI = II.symbol,
        OI = II.maskId,
        lI = II.extra,
        AI = II.watchable,
        cI = void 0 !== AI && AI,
        zI = WI.found ? WI : sI,
        JI = zI.width,
        qI = zI.height,
        XI = [fR.replacementClass, TI ? "".concat(fR.cssPrefix, "-").concat(TI) : ""].filter((function(II) {
          return -1 === lI.classes.indexOf(II)
        })).filter((function(II) {
          return "" !== II || !!II
        })).concat(lI.classes).join(" "),
        wI = {
          children: [],
          attributes: MI(MI({}, lI.attributes), {}, {
            "data-prefix": QI,
            "data-icon": TI,
            class: XI,
            role: lI.attributes.role || "img",
            viewBox: "0 0 ".concat(JI, " ").concat(qI)
          })
        };
      (function(II) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(RI) {
          return RI in II
        }))
      })(lI.attributes) || lI.attributes["aria-hidden"] || (wI.attributes["aria-hidden"] = "true"), cI && (wI.attributes[XR] = "");
      var EI = MI(MI({}, wI), {}, {
          prefix: QI,
          iconName: TI,
          main: sI,
          mask: WI,
          maskId: OI,
          transform: eI,
          symbol: gI,
          styles: MI({}, lI.styles)
        }),
        kI = WI.found && sI.found ? Ns("generateAbstractMask", EI) || {
          children: [],
          attributes: {}
        } : Ns("generateAbstractIcon", EI) || {
          children: [],
          attributes: {}
        },
        bI = kI.children,
        xI = kI.attributes;
      return EI.children = bI, EI.attributes = xI, gI ? function(II) {
        var RI = II.prefix,
          sI = II.iconName,
          WI = II.children,
          QI = II.attributes,
          TI = II.symbol,
          eI = !0 === TI ? "".concat(RI, "-").concat(fR.cssPrefix, "-").concat(sI) : TI;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: MI(MI({}, QI), {}, {
              id: eI
            }),
            children: WI
          }]
        }]
      }(EI) : function(II) {
        var RI = II.children,
          sI = II.main,
          WI = II.mask,
          QI = II.attributes,
          TI = II.styles,
          eI = II.transform;
        if (yR(eI) && sI.found && !WI.found) {
          var gI = {
            x: sI.width / sI.height / 2,
            y: .5
          };
          QI.style = PR(MI(MI({}, TI), {}, {
            "transform-origin": "".concat(gI.x + eI.x / 16, "em ").concat(gI.y + eI.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: QI,
          children: RI
        }]
      }(EI)
    }

    function sW(II) {
      var RI = II.content,
        sI = II.width,
        WI = II.height,
        QI = II.transform,
        TI = II.extra,
        eI = II.watchable,
        gI = void 0 !== eI && eI,
        OI = MI(MI({}, TI.attributes), {}, {
          class: TI.classes.join(" ")
        });
      gI && (OI[XR] = "");
      var lI = MI({}, TI.styles);
      yR(QI) && (lI.transform = function(II) {
        var RI = II.transform,
          sI = II.width,
          WI = void 0 === sI ? 16 : sI,
          QI = II.height,
          TI = void 0 === QI ? 16 : QI,
          eI = II.startCentered,
          gI = void 0 !== eI && eI,
          MI = "";
        return MI += gI && dI ? "translate(".concat(RI.x / UR - WI / 2, "em, ").concat(RI.y / UR - TI / 2, "em) ") : gI ? "translate(calc(-50% + ".concat(RI.x / UR, "em), calc(-50% + ").concat(RI.y / UR, "em)) ") : "translate(".concat(RI.x / UR, "em, ").concat(RI.y / UR, "em) "), MI += "scale(".concat(RI.size / UR * (RI.flipX ? -1 : 1), ", ").concat(RI.size / UR * (RI.flipY ? -1 : 1), ") "), MI + "rotate(".concat(RI.rotate, "deg) ")
      }({
        transform: QI,
        startCentered: !0,
        width: sI,
        height: WI
      }), lI["-webkit-transform"] = lI.transform);
      var AI = PR(lI);
      AI.length > 0 && (OI.style = AI);
      var cI = [];
      return cI.push({
        tag: "span",
        attributes: OI,
        children: [RI]
      }), cI
    }
    var WW = Qs.styles;

    function QW(II) {
      var RI = II[0],
        sI = II[1],
        WI = OI(II.slice(4), 1)[0];
      return {
        found: !0,
        width: RI,
        height: sI,
        icon: Array.isArray(WI) ? {
          tag: "g",
          attributes: {
            class: "".concat(fR.cssPrefix, "-").concat(mR.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(fR.cssPrefix, "-").concat(mR.SECONDARY),
              fill: "currentColor",
              d: WI[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(fR.cssPrefix, "-").concat(mR.PRIMARY),
              fill: "currentColor",
              d: WI[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: WI
          }
        }
      }
    }
    var TW = {
      found: !1,
      width: 512,
      height: 512
    };

    function eW(II, RI) {
      var sI = RI;
      return "fa" === RI && null !== fR.styleDefault && (RI = Ls()), new Promise((function(WI, QI) {
        if ("fa" === sI) {
          var TI = Zs(II) || {};
          II = TI.iconName || II, RI = TI.prefix || RI
        }
        if (II && RI && WW[RI] && WW[RI][II]) return WI(QW(WW[RI][II]));
        ! function(II, RI) {
          HR || fR.showMissingIcons || !II || console.error('Icon with name "'.concat(II, '" and prefix "').concat(RI, '" is missing.'))
        }(II, RI), WI(MI(MI({}, TW), {}, {
          icon: fR.showMissingIcons && II && Ns("missingIconAbstract") || {}
        }))
      }))
    }
    var gW = function() {},
      MW = fR.measurePerformance && KI && KI.mark && KI.measure ? KI : {
        mark: gW,
        measure: gW
      },
      OW = 'FA "7.2.0"',
      lW = function(II) {
        MW.mark("".concat(OW, " ").concat(II, " ends")), MW.measure("".concat(OW, " ").concat(II), "".concat(OW, " ").concat(II, " begins"), "".concat(OW, " ").concat(II, " ends"))
      },
      AW = function(II) {
        return MW.mark("".concat(OW, " ").concat(II, " begins")),
          function() {
            return lW(II)
          }
      },
      cW = function() {};

    function zW(II) {
      return "string" === typeof(II.getAttribute ? II.getAttribute(XR) : null)
    }

    function JW(II) {
      return pI.createElementNS("http://www.w3.org/2000/svg", II)
    }

    function qW(II) {
      return pI.createElement(II)
    }

    function XW(II) {
      var RI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        sI = void 0 === RI ? "svg" === II.tag ? JW : qW : RI;
      if ("string" === typeof II) return pI.createTextNode(II);
      var WI = sI(II.tag);
      return Object.keys(II.attributes || []).forEach((function(RI) {
        WI.setAttribute(RI, II.attributes[RI])
      })), (II.children || []).forEach((function(II) {
        WI.appendChild(XW(II, {
          ceFn: sI
        }))
      })), WI
    }
    var wW = {
      replace: function(II) {
        var RI = II[0];
        if (RI.parentNode)
          if (II[1].forEach((function(II) {
              RI.parentNode.insertBefore(XW(II), RI)
            })), null === RI.getAttribute(XR) && fR.keepOriginalSource) {
            var sI = pI.createComment(function(II) {
              var RI = " ".concat(II.outerHTML, " ");
              return "".concat(RI, "Font Awesome fontawesome.com ")
            }(RI));
            RI.parentNode.replaceChild(sI, RI)
          } else RI.remove()
      },
      nest: function(II) {
        var RI = II[0],
          sI = II[1];
        if (~aR(RI).indexOf(fR.replacementClass)) return wW.replace(II);
        var WI = new RegExp("".concat(fR.cssPrefix, "-.*"));
        if (delete sI[0].attributes.id, sI[0].attributes.class) {
          var QI = sI[0].attributes.class.split(" ").reduce((function(II, RI) {
            return RI === fR.replacementClass || RI.match(WI) ? II.toSvg.push(RI) : II.toNode.push(RI), II
          }), {
            toNode: [],
            toSvg: []
          });
          sI[0].attributes.class = QI.toSvg.join(" "), 0 === QI.toNode.length ? RI.removeAttribute("class") : RI.setAttribute("class", QI.toNode.join(" "))
        }
        var TI = sI.map((function(II) {
          return Ms(II)
        })).join("\n");
        RI.setAttribute(XR, ""), RI.innerHTML = TI
      }
    };

    function EW(II) {
      II()
    }

    function kW(II, RI) {
      var sI = "function" === typeof RI ? RI : cW;
      if (0 === II.length) sI();
      else {
        var WI = EW;
        "async" === fR.mutateApproach && (WI = HI.requestAnimationFrame || EW), WI((function() {
          var RI = !0 === fR.autoReplaceSvg ? wW.replace : wW[fR.autoReplaceSvg] || wW.replace,
            WI = AW("mutate");
          II.map(RI), WI(), sI()
        }))
      }
    }
    var bW = !1;

    function xW() {
      bW = !0
    }

    function SW() {
      bW = !1
    }
    var HW = null;

    function pW(II) {
      if (vI && fR.observeMutations) {
        var RI = II.treeCallback,
          sI = void 0 === RI ? cW : RI,
          WI = II.nodeCallback,
          QI = void 0 === WI ? cW : WI,
          TI = II.pseudoElementsCallback,
          eI = void 0 === TI ? cW : TI,
          gI = II.observeMutationsRoot,
          MI = void 0 === gI ? pI : gI;
        HW = new vI((function(II) {
          if (!bW) {
            var RI = Ls();
            NR(II).forEach((function(II) {
              if ("childList" === II.type && II.addedNodes.length > 0 && !zW(II.addedNodes[0]) && (fR.searchPseudoElements && eI(II.target), sI(II.target)), "attributes" === II.type && II.target.parentNode && fR.searchPseudoElements && eI([II.target], !0), "attributes" === II.type && zW(II.target) && ~iR.indexOf(II.attributeName))
                if ("class" === II.attributeName && function(II) {
                    var RI = II.getAttribute ? II.getAttribute(ER) : null,
                      sI = II.getAttribute ? II.getAttribute(kR) : null;
                    return RI && sI
                  }(II.target)) {
                  var WI = ms(aR(II.target)),
                    TI = WI.prefix,
                    gI = WI.iconName;
                  II.target.setAttribute(ER, TI || RI), gI && II.target.setAttribute(kR, gI)
                } else(MI = II.target) && MI.classList && MI.classList.contains && MI.classList.contains(fR.replacementClass) && QI(II.target);
              var MI
            }))
          }
        })), rI && HW.observe(MI, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function vW(II) {
      var RI, sI, WI = II.getAttribute("data-prefix"),
        QI = II.getAttribute("data-icon"),
        TI = void 0 !== II.innerText ? II.innerText.trim() : "",
        eI = ms(aR(II));
      return eI.prefix || (eI.prefix = Ls()), WI && QI && (eI.prefix = WI, eI.iconName = QI), eI.iconName && eI.prefix || (eI.prefix && TI.length > 0 && (eI.iconName = (RI = eI.prefix, sI = II.innerText, (xs[RI] || {})[sI] || ds(eI.prefix, As(II.innerText)))), !eI.iconName && fR.autoFetchSvg && II.firstChild && II.firstChild.nodeType === Node.TEXT_NODE && (eI.iconName = II.firstChild.data)), eI
    }

    function KW(II) {
      var RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        sI = vW(II),
        WI = sI.iconName,
        QI = sI.prefix,
        TI = sI.rest,
        eI = function(II) {
          return NR(II.attributes).reduce((function(II, RI) {
            return "class" !== II.name && "style" !== II.name && (II[RI.name] = RI.value), II
          }), {})
        }(II),
        gI = Gs("parseNodeAttributes", {}, II),
        OI = RI.styleParser ? function(II) {
          var RI = II.getAttribute("style"),
            sI = [];
          return RI && (sI = RI.split(";").reduce((function(II, RI) {
            var sI = RI.split(":"),
              WI = sI[0],
              QI = sI.slice(1);
            return WI && QI.length > 0 && (II[WI] = QI.join(":").trim()), II
          }), {})), sI
        }(II) : [];
      return MI({
        iconName: WI,
        prefix: QI,
        transform: GR,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: TI,
          styles: OI,
          attributes: eI
        }
      }, gI)
    }
    var rW = Qs.styles;

    function dW(II) {
      var RI = "nest" === fR.autoReplaceSvg ? KW(II, {
        styleParser: !1
      }) : KW(II);
      return ~RI.extra.classes.indexOf(CR) ? Ns("generateLayersText", II, RI) : Ns("generateSvgReplacementMutation", II, RI)
    }

    function jW(II) {
      var RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!rI) return Promise.resolve();
      var sI = pI.documentElement.classList,
        WI = function(II) {
          return sI.add("".concat(bR, "-").concat(II))
        },
        QI = function(II) {
          return sI.remove("".concat(bR, "-").concat(II))
        },
        TI = fR.autoFetchSvg ? [].concat(lI(IR), lI(lR)) : nI.concat(Object.keys(rW));
      TI.includes("fa") || TI.push("fa");
      var eI = [".".concat(CR, ":not([").concat(XR, "])")].concat(TI.map((function(II) {
        return ".".concat(II, ":not([").concat(XR, "])")
      }))).join(", ");
      if (0 === eI.length) return Promise.resolve();
      var gI = [];
      try {
        gI = NR(II.querySelectorAll(eI))
      } catch (AI) {}
      if (!(gI.length > 0)) return Promise.resolve();
      WI("pending"), QI("complete");
      var MI = AW("onTree"),
        OI = gI.reduce((function(II, RI) {
          try {
            var sI = dW(RI);
            sI && II.push(sI)
          } catch (AI) {
            HR || "MissingIcon" === AI.name && console.error(AI)
          }
          return II
        }), []);
      return new Promise((function(II, sI) {
        Promise.all(OI).then((function(sI) {
          kW(sI, (function() {
            WI("active"), WI("complete"), QI("pending"), "function" === typeof RI && RI(), MI(), II()
          }))
        })).catch((function(II) {
          MI(), sI(II)
        }))
      }))
    }

    function nW(II) {
      var RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      dW(II).then((function(II) {
        II && kW([II], RI)
      }))
    }
    var ZW = function(II) {
        var RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          sI = RI.transform,
          WI = void 0 === sI ? GR : sI,
          QI = RI.symbol,
          TI = void 0 !== QI && QI,
          eI = RI.mask,
          gI = void 0 === eI ? null : eI,
          OI = RI.maskId,
          lI = void 0 === OI ? null : OI,
          AI = RI.classes,
          cI = void 0 === AI ? [] : AI,
          zI = RI.attributes,
          JI = void 0 === zI ? {} : zI,
          qI = RI.styles,
          XI = void 0 === qI ? {} : qI;
        if (II) {
          var wI = II.prefix,
            EI = II.iconName,
            kI = II.icon;
          return IW(MI({
            type: "icon"
          }, II), (function() {
            return us("beforeDOMElementCreation", {
              iconDefinition: II,
              params: RI
            }), RW({
              icons: {
                main: QW(kI),
                mask: gI ? QW(gI.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: wI,
              iconName: EI,
              transform: MI(MI({}, GR), WI),
              symbol: TI,
              maskId: lI,
              extra: {
                attributes: JI,
                styles: XI,
                classes: cI
              }
            })
          }))
        }
      },
      LW = {
        mixout: function() {
          return {
            icon: (II = ZW, function(RI) {
              var sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                WI = (RI || {}).icon ? RI : as(RI || {}),
                QI = sI.mask;
              return QI && (QI = (QI || {}).icon ? QI : as(QI || {})), II(WI, MI(MI({}, sI), {}, {
                mask: QI
              }))
            })
          };
          var II
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(II) {
              return II.treeCallback = jW, II.nodeCallback = nW, II
            }
          }
        },
        provides: function(II) {
          II.i2svg = function(II) {
            var RI = II.node,
              sI = void 0 === RI ? pI : RI,
              WI = II.callback;
            return jW(sI, void 0 === WI ? function() {} : WI)
          }, II.generateSvgReplacementMutation = function(II, RI) {
            var sI = RI.iconName,
              WI = RI.prefix,
              QI = RI.transform,
              TI = RI.symbol,
              eI = RI.mask,
              gI = RI.maskId,
              MI = RI.extra;
            return new Promise((function(RI, lI) {
              Promise.all([eW(sI, WI), eI.iconName ? eW(eI.iconName, eI.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(eI) {
                var lI = OI(eI, 2),
                  AI = lI[0],
                  cI = lI[1];
                RI([II, RW({
                  icons: {
                    main: AI,
                    mask: cI
                  },
                  prefix: WI,
                  iconName: sI,
                  transform: QI,
                  symbol: TI,
                  maskId: gI,
                  extra: MI,
                  watchable: !0
                })])
              })).catch(lI)
            }))
          }, II.generateAbstractIcon = function(II) {
            var RI, sI = II.children,
              WI = II.attributes,
              QI = II.main,
              TI = II.transform,
              eI = PR(II.styles);
            return eI.length > 0 && (WI.style = eI), yR(TI) && (RI = Ns("generateAbstractTransformGrouping", {
              main: QI,
              transform: TI,
              containerWidth: QI.width,
              iconWidth: QI.width
            })), sI.push(RI || QI.icon), {
              children: sI,
              attributes: WI
            }
          }
        }
      },
      CW = {
        mixout: function() {
          return {
            layer: function(II) {
              var RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                sI = RI.classes,
                WI = void 0 === sI ? [] : sI;
              return IW({
                type: "layer"
              }, (function() {
                us("beforeDOMElementCreation", {
                  assembler: II,
                  params: RI
                });
                var sI = [];
                return II((function(II) {
                  Array.isArray(II) ? II.map((function(II) {
                    sI = sI.concat(II.abstract)
                  })) : sI = sI.concat(II.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(fR.cssPrefix, "-layers")].concat(lI(WI)).join(" ")
                  },
                  children: sI
                }]
              }))
            }
          }
        }
      },
      FW = {
        mixout: function() {
          return {
            counter: function(II) {
              var RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                sI = RI.title,
                WI = void 0 === sI ? null : sI,
                QI = RI.classes,
                TI = void 0 === QI ? [] : QI,
                eI = RI.attributes,
                gI = void 0 === eI ? {} : eI,
                OI = RI.styles,
                AI = void 0 === OI ? {} : OI;
              return IW({
                type: "counter",
                content: II
              }, (function() {
                return us("beforeDOMElementCreation", {
                    content: II,
                    params: RI
                  }),
                  function(II) {
                    var RI = II.content,
                      sI = II.extra,
                      WI = MI(MI({}, sI.attributes), {}, {
                        class: sI.classes.join(" ")
                      }),
                      QI = PR(sI.styles);
                    QI.length > 0 && (WI.style = QI);
                    var TI = [];
                    return TI.push({
                      tag: "span",
                      attributes: WI,
                      children: [RI]
                    }), TI
                  }({
                    content: II.toString(),
                    title: WI,
                    extra: {
                      attributes: gI,
                      styles: AI,
                      classes: ["".concat(fR.cssPrefix, "-layers-counter")].concat(lI(TI))
                    }
                  })
              }))
            }
          }
        }
      },
      iW = {
        mixout: function() {
          return {
            text: function(II) {
              var RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                sI = RI.transform,
                WI = void 0 === sI ? GR : sI,
                QI = RI.classes,
                TI = void 0 === QI ? [] : QI,
                eI = RI.attributes,
                gI = void 0 === eI ? {} : eI,
                OI = RI.styles,
                AI = void 0 === OI ? {} : OI;
              return IW({
                type: "text",
                content: II
              }, (function() {
                return us("beforeDOMElementCreation", {
                  content: II,
                  params: RI
                }), sW({
                  content: II,
                  transform: MI(MI({}, GR), WI),
                  extra: {
                    attributes: gI,
                    styles: AI,
                    classes: ["".concat(fR.cssPrefix, "-layers-text")].concat(lI(TI))
                  }
                })
              }))
            }
          }
        },
        provides: function(II) {
          II.generateLayersText = function(II, RI) {
            var sI = RI.transform,
              WI = RI.extra,
              QI = null,
              TI = null;
            if (dI) {
              var eI = parseInt(getComputedStyle(II).fontSize, 10),
                gI = II.getBoundingClientRect();
              QI = gI.width / eI, TI = gI.height / eI
            }
            return Promise.resolve([II, sW({
              content: II.innerHTML,
              width: QI,
              height: TI,
              transform: sI,
              extra: WI,
              watchable: !0
            })])
          }
        }
      },
      mW = new RegExp('"', "ug"),
      VW = [1105920, 1112319],
      DW = MI(MI(MI(MI({}, {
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
      BW = Object.keys(DW).reduce((function(II, RI) {
        return II[RI.toLowerCase()] = DW[RI], II
      }), {}),
      tW = Object.keys(BW).reduce((function(II, RI) {
        var sI = BW[RI];
        return II[RI] = sI[900] || lI(Object.entries(sI))[0][1], II
      }), {});

    function fW(II, RI) {
      var sI = "".concat("data-fa-pseudo-element-pending").concat(RI.replace(":", "-"));
      return new Promise((function(WI, QI) {
        if (null !== II.getAttribute(sI)) return WI();
        var TI = NR(II.children).filter((function(II) {
            return II.getAttribute(wR) === RI
          }))[0],
          eI = HI.getComputedStyle(II, RI),
          gI = eI.getPropertyValue("font-family"),
          OI = gI.match(FR),
          AI = eI.getPropertyValue("font-weight"),
          cI = eI.getPropertyValue("content");
        if (TI && !OI) return II.removeChild(TI), WI();
        if (OI && "none" !== cI && "" !== cI) {
          var zI = eI.getPropertyValue("content"),
            JI = function(II, RI) {
              var sI = II.replace(/^['"]|['"]$/g, "").toLowerCase(),
                WI = parseInt(RI),
                QI = isNaN(WI) ? "normal" : WI;
              return (BW[sI] || {})[QI] || tW[sI]
            }(gI, AI),
            qI = function(II) {
              return As(lI(II.replace(mW, ""))[0] || "")
            }(zI),
            XI = OI[0].startsWith("FontAwesome"),
            wI = function(II) {
              var RI = II.getPropertyValue("font-feature-settings").includes("ss01"),
                sI = II.getPropertyValue("content").replace(mW, ""),
                WI = sI.codePointAt(0),
                QI = WI >= VW[0] && WI <= VW[1],
                TI = 2 === sI.length && sI[0] === sI[1];
              return QI || TI || RI
            }(eI),
            EI = ds(JI, qI),
            kI = EI;
          if (XI) {
            var bI = function(II) {
              var RI = Hs[II],
                sI = ds("fas", II);
              return RI || (sI ? {
                prefix: "fas",
                iconName: sI
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(qI);
            bI.iconName && bI.prefix && (EI = bI.iconName, JI = bI.prefix)
          }
          if (!EI || wI || TI && TI.getAttribute(ER) === JI && TI.getAttribute(kR) === kI) WI();
          else {
            II.setAttribute(sI, kI), TI && II.removeChild(TI);
            var xI = {
                iconName: null,
                prefix: null,
                transform: GR,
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
              SI = xI.extra;
            SI.attributes[wR] = RI, eW(EI, JI).then((function(QI) {
              var TI = RW(MI(MI({}, xI), {}, {
                  icons: {
                    main: QI,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: JI,
                  iconName: kI,
                  extra: SI,
                  watchable: !0
                })),
                eI = pI.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === RI ? II.insertBefore(eI, II.firstChild) : II.appendChild(eI), eI.outerHTML = TI.map((function(II) {
                return Ms(II)
              })).join("\n"), II.removeAttribute(sI), WI()
            })).catch(QI)
          }
        } else WI()
      }))
    }

    function YW(II) {
      return Promise.all([fW(II, "::before"), fW(II, "::after")])
    }

    function UW(II) {
      return II.parentNode !== document.head && !~xR.indexOf(II.tagName.toUpperCase()) && !II.getAttribute(wR) && (!II.parentNode || "svg" !== II.parentNode.tagName)
    }
    var GW = function(II) {
        return !!II && SR.some((function(RI) {
          return II.includes(RI)
        }))
      },
      uW = function(II) {
        if (!II) return [];
        var RI = new Set,
          sI = II.split(/,(?![^()]*\))/).map((function(II) {
            return II.trim()
          }));
        sI = sI.flatMap((function(II) {
          return II.includes("(") ? II : II.split(",").map((function(II) {
            return II.trim()
          }))
        }));
        var WI, QI = TI(sI);
        try {
          for (QI.s(); !(WI = QI.n()).done;) {
            var eI = WI.value;
            if (GW(eI)) {
              var gI = SR.reduce((function(II, RI) {
                return II.replace(RI, "")
              }), eI);
              "" !== gI && "*" !== gI && RI.add(gI)
            }
          }
        } catch (MI) {
          QI.e(MI)
        } finally {
          QI.f()
        }
        return RI
      };

    function NW(II) {
      if (rI) {
        var RI;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) RI = II;
        else if (fR.searchPseudoElementsFullScan) RI = II.querySelectorAll("*");
        else {
          var sI, WI = new Set,
            QI = TI(document.styleSheets);
          try {
            for (QI.s(); !(sI = QI.n()).done;) {
              var eI = sI.value;
              try {
                var gI, MI = TI(eI.cssRules);
                try {
                  for (MI.s(); !(gI = MI.n()).done;) {
                    var OI, lI = gI.value,
                      AI = TI(uW(lI.selectorText));
                    try {
                      for (AI.s(); !(OI = AI.n()).done;) {
                        var cI = OI.value;
                        WI.add(cI)
                      }
                    } catch (JI) {
                      AI.e(JI)
                    } finally {
                      AI.f()
                    }
                  }
                } catch (JI) {
                  MI.e(JI)
                } finally {
                  MI.f()
                }
              } catch (qI) {
                fR.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(eI.href, " (").concat(qI.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (JI) {
            QI.e(JI)
          } finally {
            QI.f()
          }
          if (!WI.size) return;
          var zI = Array.from(WI).join(", ");
          try {
            RI = II.querySelectorAll(zI)
          } catch (XI) {}
        }
        return new Promise((function(II, sI) {
          var WI = NR(RI).filter(UW).map(YW),
            QI = AW("searchPseudoElements");
          xW(), Promise.all(WI).then((function() {
            QI(), SW(), II()
          })).catch((function() {
            QI(), SW(), sI()
          }))
        }))
      }
    }
    var aW = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(II) {
              return II.pseudoElementsCallback = NW, II
            }
          }
        },
        provides: function(II) {
          II.pseudoElements2svg = function(II) {
            var RI = II.node,
              sI = void 0 === RI ? pI : RI;
            fR.searchPseudoElements && NW(sI)
          }
        }
      },
      oW = !1,
      PW = function(II) {
        return II.toLowerCase().split(" ").reduce((function(II, RI) {
          var sI = RI.toLowerCase().split("-"),
            WI = sI[0],
            QI = sI.slice(1).join("-");
          if (WI && "h" === QI) return II.flipX = !0, II;
          if (WI && "v" === QI) return II.flipY = !0, II;
          if (QI = parseFloat(QI), isNaN(QI)) return II;
          switch (WI) {
            case "grow":
              II.size = II.size + QI;
              break;
            case "shrink":
              II.size = II.size - QI;
              break;
            case "left":
              II.x = II.x - QI;
              break;
            case "right":
              II.x = II.x + QI;
              break;
            case "up":
              II.y = II.y - QI;
              break;
            case "down":
              II.y = II.y + QI;
              break;
            case "rotate":
              II.rotate = II.rotate + QI
          }
          return II
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      yW = {
        mixout: function() {
          return {
            parse: {
              transform: function(II) {
                return PW(II)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(II, RI) {
              var sI = RI.getAttribute("data-fa-transform");
              return sI && (II.transform = PW(sI)), II
            }
          }
        },
        provides: function(II) {
          II.generateAbstractTransformGrouping = function(II) {
            var RI = II.main,
              sI = II.transform,
              WI = II.containerWidth,
              QI = II.iconWidth,
              TI = {
                transform: "translate(".concat(WI / 2, " 256)")
              },
              eI = "translate(".concat(32 * sI.x, ", ").concat(32 * sI.y, ") "),
              gI = "scale(".concat(sI.size / 16 * (sI.flipX ? -1 : 1), ", ").concat(sI.size / 16 * (sI.flipY ? -1 : 1), ") "),
              OI = "rotate(".concat(sI.rotate, " 0 0)"),
              lI = {
                outer: TI,
                inner: {
                  transform: "".concat(eI, " ").concat(gI, " ").concat(OI)
                },
                path: {
                  transform: "translate(".concat(QI / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: MI({}, lI.outer),
              children: [{
                tag: "g",
                attributes: MI({}, lI.inner),
                children: [{
                  tag: RI.icon.tag,
                  children: RI.icon.children,
                  attributes: MI(MI({}, RI.icon.attributes), lI.path)
                }]
              }]
            }
          }
        }
      },
      hW = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function IQ(II) {
      var RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return II.attributes && (II.attributes.fill || RI) && (II.attributes.fill = "black"), II
    }
    var RQ = {
        hooks: function() {
          return {
            parseNodeAttributes: function(II, RI) {
              var sI = RI.getAttribute("data-fa-mask"),
                WI = sI ? ms(sI.split(" ").map((function(II) {
                  return II.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return WI.prefix || (WI.prefix = Ls()), II.mask = WI, II.maskId = RI.getAttribute("data-fa-mask-id"), II
            }
          }
        },
        provides: function(II) {
          II.generateAbstractMask = function(II) {
            var RI, sI = II.children,
              WI = II.attributes,
              QI = II.main,
              TI = II.mask,
              eI = II.maskId,
              gI = II.transform,
              OI = QI.width,
              lI = QI.icon,
              AI = TI.width,
              cI = TI.icon,
              zI = function(II) {
                var RI = II.transform,
                  sI = II.containerWidth,
                  WI = II.iconWidth,
                  QI = {
                    transform: "translate(".concat(sI / 2, " 256)")
                  },
                  TI = "translate(".concat(32 * RI.x, ", ").concat(32 * RI.y, ") "),
                  eI = "scale(".concat(RI.size / 16 * (RI.flipX ? -1 : 1), ", ").concat(RI.size / 16 * (RI.flipY ? -1 : 1), ") "),
                  gI = "rotate(".concat(RI.rotate, " 0 0)");
                return {
                  outer: QI,
                  inner: {
                    transform: "".concat(TI, " ").concat(eI, " ").concat(gI)
                  },
                  path: {
                    transform: "translate(".concat(WI / 2 * -1, " -256)")
                  }
                }
              }({
                transform: gI,
                containerWidth: AI,
                iconWidth: OI
              }),
              JI = {
                tag: "rect",
                attributes: MI(MI({}, hW), {}, {
                  fill: "white"
                })
              },
              qI = lI.children ? {
                children: lI.children.map(IQ)
              } : {},
              XI = {
                tag: "g",
                attributes: MI({}, zI.inner),
                children: [IQ(MI({
                  tag: lI.tag,
                  attributes: MI(MI({}, lI.attributes), zI.path)
                }, qI))]
              },
              wI = {
                tag: "g",
                attributes: MI({}, zI.outer),
                children: [XI]
              },
              EI = "mask-".concat(eI || uR()),
              kI = "clip-".concat(eI || uR()),
              bI = {
                tag: "mask",
                attributes: MI(MI({}, hW), {}, {
                  id: EI,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [JI, wI]
              },
              xI = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: kI
                  },
                  children: (RI = cI, "g" === RI.tag ? RI.children : [RI])
                }, bI]
              };
            return sI.push(xI, {
              tag: "rect",
              attributes: MI({
                fill: "currentColor",
                "clip-path": "url(#".concat(kI, ")"),
                mask: "url(#".concat(EI, ")")
              }, hW)
            }), {
              children: sI,
              attributes: WI
            }
          }
        }
      },
      sQ = {
        provides: function(II) {
          var RI = !1;
          HI.matchMedia && (RI = HI.matchMedia("(prefers-reduced-motion: reduce)").matches), II.missingIconAbstract = function() {
            var II = [],
              sI = {
                fill: "currentColor"
              },
              WI = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            II.push({
              tag: "path",
              attributes: MI(MI({}, sI), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var QI = MI(MI({}, WI), {}, {
                attributeName: "opacity"
              }),
              TI = {
                tag: "circle",
                attributes: MI(MI({}, sI), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return RI || TI.children.push({
              tag: "animate",
              attributes: MI(MI({}, WI), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: MI(MI({}, QI), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), II.push(TI), II.push({
              tag: "path",
              attributes: MI(MI({}, sI), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: RI ? [] : [{
                tag: "animate",
                attributes: MI(MI({}, QI), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), RI || II.push({
              tag: "path",
              attributes: MI(MI({}, sI), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: MI(MI({}, QI), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: II
            }
          }
        }
      };
    ! function(II, RI) {
      var sI = RI.mixoutsTo;
      ts = II, fs = {}, Object.keys(Ys).forEach((function(II) {
        -1 === Us.indexOf(II) && delete Ys[II]
      })), ts.forEach((function(II) {
        var RI = II.mixout ? II.mixout() : {};
        if (Object.keys(RI).forEach((function(II) {
            "function" === typeof RI[II] && (sI[II] = RI[II]), "object" === cI(RI[II]) && Object.keys(RI[II]).forEach((function(WI) {
              sI[II] || (sI[II] = {}), sI[II][WI] = RI[II][WI]
            }))
          })), II.hooks) {
          var WI = II.hooks();
          Object.keys(WI).forEach((function(II) {
            fs[II] || (fs[II] = []), fs[II].push(WI[II])
          }))
        }
        II.provides && II.provides(Ys)
      }))
    }([ss, LW, CW, FW, iW, aW, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              xW(), oW = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            pW(Gs("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            HW && HW.disconnect()
          },
          watch: function(II) {
            var RI = II.observeMutationsRoot;
            oW ? SW() : pW(Gs("mutationObserverCallbacks", {
              observeMutationsRoot: RI
            }))
          }
        }
      }
    }, yW, RQ, sQ, {
      hooks: function() {
        return {
          parseNodeAttributes: function(II, RI) {
            var sI = RI.getAttribute("data-fa-symbol"),
              WI = null !== sI && ("" === sI || sI);
            return II.symbol = WI, II
          }
        }
      }
    }], {
      mixoutsTo: ys
    });
    var WQ = ys.noAuto,
      QQ = ys.config,
      TQ = ys.library,
      eQ = ys.dom,
      gQ = ys.parse,
      MQ = ys.findIconDefinition,
      OQ = ys.toHtml,
      lQ = ys.icon,
      AQ = ys.layer,
      cQ = ys.text,
      zQ = ys.counter
  },
  8551: II => {
    II.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);