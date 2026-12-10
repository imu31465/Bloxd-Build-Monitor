/*! For license information please see hvkwon.fa-renderer.ff48575e.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  9243: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      FontAwesomeIcon: () => wN
    });
    var tN = eN(9241),
      ON = eN(7385),
      VN = eN.n(ON),
      uN = eN(77);

    function KN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function HN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != typeof NN || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != typeof tN) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == typeof nN ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function FN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function fN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? FN(Object(eN), !0).forEach((function(nN) {
          HN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : FN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function rN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || BN(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dN(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return KN(NN)
      }(NN) || function(NN) {
        if ("undefined" != typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || BN(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LN(NN) {
      return LN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, LN(NN)
    }

    function BN(NN, nN) {
      if (NN) {
        if ("string" == typeof NN) return KN(NN, nN);
        var eN = {}.toString.call(NN).slice(8, -1);
        return "Object" === eN && NN.constructor && (eN = NN.constructor.name), "Map" === eN || "Set" === eN ? Array.from(NN) : "Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN) ? KN(NN, nN) : void 0
      }
    }
    var jN;
    try {
      var TN = eN(9247);
      jN = TN.version
    } catch (bN) {
      jN = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function hN(NN) {
      var nN = NN.beat,
        eN = NN.fade,
        tN = NN.beatFade,
        ON = NN.bounce,
        VN = NN.shake,
        uN = NN.flash,
        KN = NN.spin,
        FN = NN.spinPulse,
        fN = NN.spinReverse,
        dN = NN.pulse,
        LN = NN.fixedWidth,
        BN = NN.inverse,
        TN = NN.border,
        hN = NN.listItem,
        RN = NN.flip,
        XN = NN.size,
        YN = NN.rotation,
        gN = NN.pull,
        JN = NN.swapOpacity,
        iN = NN.rotateBy,
        wN = NN.widthAuto,
        ZN = function(NN, nN) {
          for (var eN = rN(NN.split("-"), 2), tN = eN[0], ON = eN[1], VN = rN(nN.split("-"), 2), uN = VN[0], KN = VN[1], HN = tN.split("."), FN = uN.split("."), fN = 0; fN < Math.max(HN.length, FN.length); fN++) {
            var dN = HN[fN] || "0",
              LN = FN[fN] || "0",
              BN = parseInt(dN, 10),
              jN = parseInt(LN, 10);
            if (BN !== jN) return BN > jN
          }
          for (var TN = 0; TN < Math.max(HN.length, FN.length); TN++) {
            var hN = HN[TN] || "0",
              RN = FN[TN] || "0";
            if (hN !== RN && hN.length !== RN.length) return hN.length < RN.length
          }
          return !(ON && !KN)
        }(jN, "7.0.0"),
        bN = HN(HN(HN(HN(HN(HN({
          "fa-beat": nN,
          "fa-fade": eN,
          "fa-beat-fade": tN,
          "fa-bounce": ON,
          "fa-shake": VN,
          "fa-flash": uN,
          "fa-spin": KN,
          "fa-spin-reverse": fN,
          "fa-spin-pulse": FN,
          "fa-pulse": dN,
          "fa-fw": LN,
          "fa-inverse": BN,
          "fa-border": TN,
          "fa-li": hN,
          "fa-flip": !0 === RN,
          "fa-flip-horizontal": "horizontal" === RN || "both" === RN,
          "fa-flip-vertical": "vertical" === RN || "both" === RN
        }, "fa-".concat(XN), "undefined" !== typeof XN && null !== XN), "fa-rotate-".concat(YN), "undefined" !== typeof YN && null !== YN && 0 !== YN), "fa-pull-".concat(gN), "undefined" !== typeof gN && null !== gN), "fa-swap-opacity", JN), "fa-rotate-by", ZN && iN), "fa-width-auto", ZN && wN);
      return Object.keys(bN).map((function(NN) {
        return bN[NN] ? NN : null
      })).filter((function(NN) {
        return NN
      }))
    }

    function RN(NN) {
      return nN = NN, (nN -= 0) === nN ? NN : (NN = NN.replace(/[\-_\s]+(.)?/g, (function(NN, nN) {
        return nN ? nN.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + NN.substr(1);
      var nN
    }
    var XN = ["style"];
    var YN = !1;
    try {
      YN = !0
    } catch (bN) {}

    function gN(NN) {
      return NN && "object" === LN(NN) && NN.prefix && NN.iconName && NN.icon ? NN : tN.parse.icon ? tN.parse.icon(NN) : null === NN ? null : NN && "object" === LN(NN) && NN.prefix && NN.iconName ? NN : Array.isArray(NN) && 2 === NN.length ? {
        prefix: NN[0],
        iconName: NN[1]
      } : "string" === typeof NN ? {
        prefix: "fas",
        iconName: NN
      } : void 0
    }

    function JN(NN, nN) {
      return Array.isArray(nN) && nN.length > 0 || !Array.isArray(nN) && nN ? HN({}, NN, nN) : {}
    }
    var iN = {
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
      wN = uN.forwardRef((function(NN, nN) {
        var eN = fN(fN({}, iN), NN),
          ON = eN.icon,
          VN = eN.mask,
          uN = eN.symbol,
          KN = eN.className,
          HN = eN.title,
          FN = eN.titleId,
          rN = eN.maskId,
          LN = gN(ON),
          BN = JN("classes", [].concat(dN(hN(eN)), dN((KN || "").split(" ")))),
          jN = JN("transform", "string" === typeof eN.transform ? tN.parse.transform(eN.transform) : eN.transform),
          TN = JN("mask", gN(VN)),
          RN = (0, tN.icon)(LN, fN(fN(fN(fN({}, BN), jN), TN), {}, {
            symbol: uN,
            title: HN,
            titleId: FN,
            maskId: rN
          }));
        if (!RN) return function() {
          var NN;
          !YN && console && "function" === typeof console.error && (NN = console).error.apply(NN, arguments)
        }("Could not find icon", LN), null;
        var XN = RN.abstract,
          wN = {
            ref: nN
          };
        return Object.keys(eN).forEach((function(NN) {
          iN.hasOwnProperty(NN) || (wN[NN] = eN[NN])
        })), ZN(XN[0], wN)
      }));
    wN.displayName = "FontAwesomeIcon", wN.propTypes = {
      beat: VN().bool,
      border: VN().bool,
      beatFade: VN().bool,
      bounce: VN().bool,
      className: VN().string,
      fade: VN().bool,
      flash: VN().bool,
      mask: VN().oneOfType([VN().object, VN().array, VN().string]),
      maskId: VN().string,
      fixedWidth: VN().bool,
      inverse: VN().bool,
      flip: VN().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: VN().oneOfType([VN().object, VN().array, VN().string]),
      listItem: VN().bool,
      pull: VN().oneOf(["right", "left"]),
      pulse: VN().bool,
      rotation: VN().oneOf([0, 90, 180, 270]),
      rotateBy: VN().bool,
      shake: VN().bool,
      size: VN().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: VN().bool,
      spinPulse: VN().bool,
      spinReverse: VN().bool,
      symbol: VN().oneOfType([VN().bool, VN().string]),
      title: VN().string,
      titleId: VN().string,
      transform: VN().oneOfType([VN().string, VN().object]),
      swapOpacity: VN().bool,
      widthAuto: VN().bool
    };
    var ZN = function NN(nN, eN) {
      var tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof eN) return eN;
      var ON = (eN.children || []).map((function(eN) {
          return NN(nN, eN)
        })),
        VN = Object.keys(eN.attributes || {}).reduce((function(NN, nN) {
          var tN = eN.attributes[nN];
          switch (nN) {
            case "class":
              NN.attrs.className = tN, delete eN.attributes.class;
              break;
            case "style":
              NN.attrs.style = tN.split(";").map((function(NN) {
                return NN.trim()
              })).filter((function(NN) {
                return NN
              })).reduce((function(NN, nN) {
                var eN, tN = nN.indexOf(":"),
                  ON = RN(nN.slice(0, tN)),
                  VN = nN.slice(tN + 1).trim();
                return ON.startsWith("webkit") ? NN[(eN = ON, eN.charAt(0).toUpperCase() + eN.slice(1))] = VN : NN[ON] = VN, NN
              }), {});
              break;
            default:
              0 === nN.indexOf("aria-") || 0 === nN.indexOf("data-") ? NN.attrs[nN.toLowerCase()] = tN : NN.attrs[RN(nN)] = tN
          }
          return NN
        }), {
          attrs: {}
        }),
        uN = tN.style,
        KN = void 0 === uN ? {} : uN,
        HN = function(NN, nN) {
          if (null == NN) return {};
          var eN, tN, ON = function(NN, nN) {
            if (null == NN) return {};
            var eN = {};
            for (var tN in NN)
              if ({}.hasOwnProperty.call(NN, tN)) {
                if (-1 !== nN.indexOf(tN)) continue;
                eN[tN] = NN[tN]
              } return eN
          }(NN, nN);
          if (Object.getOwnPropertySymbols) {
            var VN = Object.getOwnPropertySymbols(NN);
            for (tN = 0; tN < VN.length; tN++) eN = VN[tN], -1 === nN.indexOf(eN) && {}.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
          }
          return ON
        }(tN, XN);
      return VN.attrs.style = fN(fN({}, VN.attrs.style), KN), nN.apply(void 0, [eN.tag, fN(fN({}, VN.attrs), HN)].concat(dN(ON)))
    }.bind(null, uN.createElement)
  },
  7389: (NN, nN, eN) => {
    var tN = eN(7394);

    function ON() {}

    function VN() {}
    VN.resetWarningCache = ON, NN.exports = function() {
      function NN(NN, nN, eN, ON, VN, uN) {
        if (uN !== tN) {
          var KN = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KN.name = "Invariant Violation", KN
        }
      }

      function nN() {
        return NN
      }
      NN.isRequired = NN;
      var eN = {
        array: NN,
        bigint: NN,
        bool: NN,
        func: NN,
        number: NN,
        object: NN,
        string: NN,
        symbol: NN,
        any: NN,
        arrayOf: nN,
        element: NN,
        elementType: NN,
        instanceOf: nN,
        node: NN,
        objectOf: nN,
        oneOf: nN,
        oneOfType: nN,
        shape: nN,
        exact: nN,
        checkPropTypes: VN,
        resetWarningCache: ON
      };
      return eN.PropTypes = eN, eN
    }
  },
  7385: (NN, nN, eN) => {
    NN.exports = eN(7389)()
  },
  7394: NN => {
    NN.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9241: (NN, nN, eN) => {
    function tN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function ON(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, rN(tN.key), tN)
      }
    }

    function VN(NN, nN) {
      var eN = "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
      if (!eN) {
        if (Array.isArray(NN) || (eN = LN(NN)) || nN && NN && "number" == typeof NN.length) {
          eN && (NN = eN);
          var tN = 0,
            ON = function() {};
          return {
            s: ON,
            n: function() {
              return tN >= NN.length ? {
                done: !0
              } : {
                done: !1,
                value: NN[tN++]
              }
            },
            e: function(NN) {
              throw NN
            },
            f: ON
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var VN, uN = !0,
        KN = !1;
      return {
        s: function() {
          eN = eN.call(NN)
        },
        n: function() {
          var NN = eN.next();
          return uN = NN.done, NN
        },
        e: function(NN) {
          KN = !0, VN = NN
        },
        f: function() {
          try {
            uN || null == eN.return || eN.return()
          } finally {
            if (KN) throw VN
          }
        }
      }
    }

    function uN(NN, nN, eN) {
      return (nN = rN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function KN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function HN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? KN(Object(eN), !0).forEach((function(nN) {
          uN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : KN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function FN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || LN(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fN(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return tN(NN)
      }(NN) || function(NN) {
        if ("undefined" != typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || LN(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rN(NN) {
      var nN = function(NN, nN) {
        if ("object" != typeof NN || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != typeof tN) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == typeof nN ? nN : nN + ""
    }

    function dN(NN) {
      return dN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, dN(NN)
    }

    function LN(NN, nN) {
      if (NN) {
        if ("string" == typeof NN) return tN(NN, nN);
        var eN = {}.toString.call(NN).slice(8, -1);
        return "Object" === eN && NN.constructor && (eN = NN.constructor.name), "Map" === eN || "Set" === eN ? Array.from(NN) : "Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN) ? tN(NN, nN) : void 0
      }
    }
    eN.r(nN), eN.d(nN, {
      api: () => Ae,
      config: () => uO,
      counter: () => jO,
      dom: () => HO,
      findIconDefinition: () => fO,
      icon: () => dO,
      layer: () => LO,
      library: () => KO,
      noAuto: () => VO,
      parse: () => FO,
      text: () => BO,
      toHtml: () => rO
    });
    var BN = function() {},
      jN = {},
      TN = {},
      hN = null,
      RN = {
        mark: BN,
        measure: BN
      };
    try {
      "undefined" !== typeof window && (jN = window), "undefined" !== typeof document && (TN = document), "undefined" !== typeof MutationObserver && (hN = MutationObserver), "undefined" !== typeof performance && (RN = performance)
    } catch (lN) {}
    var XN, YN, gN = (jN.navigator || {}).userAgent,
      JN = void 0 === gN ? "" : gN,
      iN = jN,
      wN = TN,
      ZN = hN,
      bN = RN,
      GN = (iN.document, !!wN.documentElement && !!wN.head && "function" === typeof wN.addEventListener && "function" === typeof wN.createElement),
      sN = ~JN.indexOf("MSIE") || ~JN.indexOf("Trident/"),
      cN = {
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
      oN = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      yN = "classic",
      CN = "duotone",
      MN = "sharp",
      DN = "sharp-duotone",
      pN = "chisel",
      vN = "etch",
      IN = "graphite",
      SN = "jelly",
      kN = "jelly-duo",
      UN = "jelly-fill",
      QN = "notdog",
      lN = "notdog-duo",
      xN = "slab",
      aN = "slab-press",
      PN = "thumbprint",
      EN = "utility",
      mN = "utility-duo",
      WN = "utility-fill",
      zN = "whiteboard",
      qN = [yN, CN, MN, DN, pN, vN, IN, SN, kN, UN, QN, lN, xN, aN, PN, EN, mN, WN, zN],
      AN = (uN(uN(uN(uN(uN(uN(uN(uN(uN(uN(XN = {}, yN, "Classic"), CN, "Duotone"), MN, "Sharp"), DN, "Sharp Duotone"), pN, "Chisel"), vN, "Etch"), IN, "Graphite"), SN, "Jelly"), kN, "Jelly Duo"), UN, "Jelly Fill"), uN(uN(uN(uN(uN(uN(uN(uN(uN(XN, QN, "Notdog"), lN, "Notdog Duo"), xN, "Slab"), aN, "Slab Press"), PN, "Thumbprint"), EN, "Utility"), mN, "Utility Duo"), WN, "Utility Fill"), zN, "Whiteboard"), new Map([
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
      Nn = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      nn = {
        fak: "kit",
        "fa-kit": "kit"
      },
      en = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      tn = (uN(uN({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      On = {
        "kit-duotone": "fakd"
      },
      Vn = "duotone-group",
      un = "swap-opacity",
      Kn = "primary",
      Hn = "secondary",
      Fn = (uN(uN(uN(uN(uN(uN(uN(uN(uN(uN(YN = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), uN(uN(uN(uN(uN(uN(uN(uN(uN(YN, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), uN(uN({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      fn = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      rn = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      dn = rn.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Ln = [].concat(fN(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Vn, un, Kn, Hn]).concat(rn.map((function(NN) {
        return "".concat(NN, "x")
      }))).concat(dn.map((function(NN) {
        return "w-".concat(NN)
      }))),
      Bn = "___FONT_AWESOME___",
      jn = "svg-inline--fa",
      Tn = "data-fa-i2svg",
      hn = "data-fa-pseudo-element",
      Rn = "data-prefix",
      Xn = "data-icon",
      Yn = "fontawesome-i2svg",
      gn = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Jn = ["::before", "::after", ":before", ":after"],
      wn = function() {
        try {
          return !0
        } catch (NN) {
          return !1
        }
      }();

    function Zn(NN) {
      return new Proxy(NN, {
        get: function(NN, nN) {
          return nN in NN ? NN[nN] : NN[yN]
        }
      })
    }
    var bn = HN({}, cN);
    bn[yN] = HN(HN(HN(HN({}, {
      "fa-duotone": "duotone"
    }), cN[yN]), nn), en);
    var Gn = Zn(bn),
      sn = HN({}, {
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
    sn[yN] = HN(HN(HN(HN({}, {
      duotone: "fad"
    }), sn[yN]), tn), On);
    var cn = Zn(sn),
      yn = HN({}, Fn);
    yn[yN] = HN(HN({}, yn[yN]), {
      fak: "fa-kit"
    });
    var Cn = Zn(yn),
      Mn = HN({}, {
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
    Mn[yN] = HN(HN({}, Mn[yN]), {
      "fa-kit": "fak"
    });
    Zn(Mn);
    var Dn = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      pn = "fa-layers-text",
      vn = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      In = (Zn(HN({}, {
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
      Sn = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      kn = [].concat(fN(["kit"]), fN(Ln)),
      Un = iN.FontAwesomeConfig || {};
    if (wN && "function" === typeof wN.querySelector) {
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
      ].forEach((function(NN) {
        var nN = FN(NN, 2),
          eN = nN[0],
          tN = nN[1],
          ON = function(NN) {
            return "" === NN || "false" !== NN && ("true" === NN || NN)
          }(function(NN) {
            var nN = wN.querySelector("script[" + NN + "]");
            if (nN) return nN.getAttribute(NN)
          }(eN));
        void 0 !== ON && null !== ON && (Un[tN] = ON)
      }))
    }
    var Qn = {
      styleDefault: "solid",
      familyDefault: yN,
      cssPrefix: "fa",
      replacementClass: jn,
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
    Un.familyPrefix && (Un.cssPrefix = Un.familyPrefix);
    var xn = HN(HN({}, Qn), Un);
    xn.autoReplaceSvg || (xn.observeMutations = !1);
    var an = {};
    Object.keys(Qn).forEach((function(NN) {
      Object.defineProperty(an, NN, {
        enumerable: !0,
        set: function(nN) {
          xn[NN] = nN, Pn.forEach((function(NN) {
            return NN(an)
          }))
        },
        get: function() {
          return xn[NN]
        }
      })
    })), Object.defineProperty(an, "familyPrefix", {
      enumerable: !0,
      set: function(NN) {
        xn.cssPrefix = NN, Pn.forEach((function(NN) {
          return NN(an)
        }))
      },
      get: function() {
        return xn.cssPrefix
      }
    }), iN.FontAwesomeConfig = an;
    var Pn = [];
    var En = 16,
      mn = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function Wn() {
      for (var NN = 12, nN = ""; NN-- > 0;) nN += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return nN
    }

    function zn(NN) {
      for (var nN = [], eN = (NN || []).length >>> 0; eN--;) nN[eN] = NN[eN];
      return nN
    }

    function qn(NN) {
      return NN.classList ? zn(NN.classList) : (NN.getAttribute("class") || "").split(" ").filter((function(NN) {
        return NN
      }))
    }

    function An(NN) {
      return "".concat(NN).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Ne(NN) {
      return Object.keys(NN || {}).reduce((function(nN, eN) {
        return nN + "".concat(eN, ": ").concat(NN[eN].trim(), ";")
      }), "")
    }

    function ne(NN) {
      return NN.size !== mn.size || NN.x !== mn.x || NN.y !== mn.y || NN.rotate !== mn.rotate || NN.flipX || NN.flipY
    }

    function ee() {
      var NN = "fa",
        nN = jn,
        eN = an.cssPrefix,
        tN = an.replacementClass,
        ON = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (eN !== NN || tN !== nN) {
        var VN = new RegExp("\\.".concat(NN, "\\-"), "g"),
          uN = new RegExp("\\--".concat(NN, "\\-"), "g"),
          KN = new RegExp("\\.".concat(nN), "g");
        ON = ON.replace(VN, ".".concat(eN, "-")).replace(uN, "--".concat(eN, "-")).replace(KN, ".".concat(tN))
      }
      return ON
    }
    var te = !1;

    function Oe() {
      an.autoAddCss && !te && (! function(NN) {
        if (NN && GN) {
          var nN = wN.createElement("style");
          nN.setAttribute("type", "text/css"), nN.innerHTML = NN;
          for (var eN = wN.head.childNodes, tN = null, ON = eN.length - 1; ON > -1; ON--) {
            var VN = eN[ON],
              uN = (VN.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(uN) > -1 && (tN = VN)
          }
          wN.head.insertBefore(nN, tN)
        }
      }(ee()), te = !0)
    }
    var Ve = {
        mixout: function() {
          return {
            dom: {
              css: ee,
              insertCss: Oe
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Oe()
            },
            beforeI2svg: function() {
              Oe()
            }
          }
        }
      },
      ue = iN || {};
    ue[Bn] || (ue[Bn] = {}), ue[Bn].styles || (ue[Bn].styles = {}), ue[Bn].hooks || (ue[Bn].hooks = {}), ue[Bn].shims || (ue[Bn].shims = []);
    var Ke = ue[Bn],
      He = [],
      Fe = function() {
        wN.removeEventListener("DOMContentLoaded", Fe), fe = 1, He.map((function(NN) {
          return NN()
        }))
      },
      fe = !1;

    function re(NN) {
      var nN = NN.tag,
        eN = NN.attributes,
        tN = void 0 === eN ? {} : eN,
        ON = NN.children,
        VN = void 0 === ON ? [] : ON;
      return "string" === typeof NN ? An(NN) : "<".concat(nN, " ").concat(function(NN) {
        return Object.keys(NN || {}).reduce((function(nN, eN) {
          return nN + "".concat(eN, '="').concat(An(NN[eN]), '" ')
        }), "").trim()
      }(tN), ">").concat(VN.map(re).join(""), "</").concat(nN, ">")
    }

    function de(NN, nN, eN) {
      if (NN && NN[nN] && NN[nN][eN]) return {
        prefix: nN,
        iconName: eN,
        icon: NN[nN][eN]
      }
    }
    GN && ((fe = (wN.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(wN.readyState)) || wN.addEventListener("DOMContentLoaded", Fe));
    var Le = function(NN, nN, eN, tN) {
      var ON, VN, uN, KN = Object.keys(NN),
        HN = KN.length,
        FN = void 0 !== tN ? function(NN, nN) {
          return function(eN, tN, ON, VN) {
            return NN.call(nN, eN, tN, ON, VN)
          }
        }(nN, tN) : nN;
      for (void 0 === eN ? (ON = 1, uN = NN[KN[0]]) : (ON = 0, uN = eN); ON < HN; ON++) uN = FN(uN, NN[VN = KN[ON]], VN, NN);
      return uN
    };

    function Be(NN) {
      return 1 !== fN(NN).length ? null : NN.codePointAt(0).toString(16)
    }

    function je(NN) {
      return Object.keys(NN).reduce((function(nN, eN) {
        var tN = NN[eN];
        return !!tN.icon ? nN[tN.iconName] = tN.icon : nN[eN] = tN, nN
      }), {})
    }

    function Te(NN, nN) {
      var eN = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        tN = void 0 !== eN && eN,
        ON = je(nN);
      "function" !== typeof Ke.hooks.addPack || tN ? Ke.styles[NN] = HN(HN({}, Ke.styles[NN] || {}), ON) : Ke.hooks.addPack(NN, je(nN)), "fas" === NN && Te("fa", nN)
    }
    var he = Ke.styles,
      Re = Ke.shims,
      Xe = Object.keys(Cn),
      Ye = Xe.reduce((function(NN, nN) {
        return NN[nN] = Object.keys(Cn[nN]), NN
      }), {}),
      ge = null,
      Je = {},
      ie = {},
      we = {},
      Ze = {},
      be = {};

    function Ge(NN, nN) {
      var eN, tN = nN.split("-"),
        ON = tN[0],
        VN = tN.slice(1).join("-");
      return ON !== NN || "" === VN || (eN = VN, ~kn.indexOf(eN)) ? null : VN
    }
    var se, ce = function() {
      var NN = function(NN) {
        return Le(he, (function(nN, eN, tN) {
          return nN[tN] = Le(eN, NN, {}), nN
        }), {})
      };
      Je = NN((function(NN, nN, eN) {
        (nN[3] && (NN[nN[3]] = eN), nN[2]) && nN[2].filter((function(NN) {
          return "number" === typeof NN
        })).forEach((function(nN) {
          NN[nN.toString(16)] = eN
        }));
        return NN
      })), ie = NN((function(NN, nN, eN) {
        (NN[eN] = eN, nN[2]) && nN[2].filter((function(NN) {
          return "string" === typeof NN
        })).forEach((function(nN) {
          NN[nN] = eN
        }));
        return NN
      })), be = NN((function(NN, nN, eN) {
        var tN = nN[2];
        return NN[eN] = eN, tN.forEach((function(nN) {
          NN[nN] = eN
        })), NN
      }));
      var nN = "far" in he || an.autoFetchSvg,
        eN = Le(Re, (function(NN, eN) {
          var tN = eN[0],
            ON = eN[1],
            VN = eN[2];
          return "far" !== ON || nN || (ON = "fas"), "string" === typeof tN && (NN.names[tN] = {
            prefix: ON,
            iconName: VN
          }), "number" === typeof tN && (NN.unicodes[tN.toString(16)] = {
            prefix: ON,
            iconName: VN
          }), NN
        }), {
          names: {},
          unicodes: {}
        });
      we = eN.names, Ze = eN.unicodes, ge = De(an.styleDefault, {
        family: an.familyDefault
      })
    };

    function oe(NN, nN) {
      return (Je[NN] || {})[nN]
    }

    function ye(NN, nN) {
      return (be[NN] || {})[nN]
    }

    function Ce(NN) {
      return we[NN] || {
        prefix: null,
        iconName: null
      }
    }

    function Me() {
      return ge
    }
    se = function(NN) {
      ge = De(NN.styleDefault, {
        family: an.familyDefault
      })
    }, Pn.push(se), ce();

    function De(NN) {
      var nN = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        eN = void 0 === nN ? yN : nN,
        tN = Gn[eN][NN];
      if (eN === CN && !NN) return "fad";
      var ON = cn[eN][NN] || cn[eN][tN],
        VN = NN in Ke.styles ? NN : null;
      return ON || VN || null
    }

    function pe(NN) {
      return NN.sort().filter((function(NN, nN, eN) {
        return eN.indexOf(NN) === nN
      }))
    }
    var ve = fn.concat(Nn);

    function Ie(NN) {
      var nN = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        eN = void 0 !== nN && nN,
        tN = null,
        ON = pe(NN.filter((function(NN) {
          return ve.includes(NN)
        }))),
        VN = pe(NN.filter((function(NN) {
          return !ve.includes(NN)
        }))),
        uN = FN(ON.filter((function(NN) {
          return tN = NN, !oN.includes(NN)
        })), 1)[0],
        KN = void 0 === uN ? null : uN,
        fN = function(NN) {
          var nN = yN,
            eN = Xe.reduce((function(NN, nN) {
              return NN[nN] = "".concat(an.cssPrefix, "-").concat(nN), NN
            }), {});
          return qN.forEach((function(tN) {
            (NN.includes(eN[tN]) || NN.some((function(NN) {
              return Ye[tN].includes(NN)
            }))) && (nN = tN)
          })), nN
        }(ON),
        rN = HN(HN({}, function(NN) {
          var nN = [],
            eN = null;
          return NN.forEach((function(NN) {
            var tN = Ge(an.cssPrefix, NN);
            tN ? eN = tN : NN && nN.push(NN)
          })), {
            iconName: eN,
            rest: nN
          }
        }(VN)), {}, {
          prefix: De(KN, {
            family: fN
          })
        });
      return HN(HN(HN({}, rN), function(NN) {
        var nN = NN.values,
          eN = NN.family,
          tN = NN.canonical,
          ON = NN.givenPrefix,
          VN = void 0 === ON ? "" : ON,
          uN = NN.styles,
          KN = void 0 === uN ? {} : uN,
          HN = NN.config,
          FN = void 0 === HN ? {} : HN,
          fN = eN === CN,
          rN = nN.includes("fa-duotone") || nN.includes("fad"),
          dN = "duotone" === FN.familyDefault,
          LN = "fad" === tN.prefix || "fa-duotone" === tN.prefix;
        !fN && (rN || dN || LN) && (tN.prefix = "fad");
        (nN.includes("fa-brands") || nN.includes("fab")) && (tN.prefix = "fab");
        if (!tN.prefix && Se.includes(eN)) {
          if (Object.keys(KN).find((function(NN) {
              return ke.includes(NN)
            })) || FN.autoFetchSvg) {
            var BN = AN.get(eN).defaultShortPrefixId;
            tN.prefix = BN, tN.iconName = ye(tN.prefix, tN.iconName) || tN.iconName
          }
        }
        "fa" !== tN.prefix && "fa" !== VN || (tN.prefix = Me() || "fas");
        return tN
      }({
        values: NN,
        family: fN,
        styles: he,
        config: an,
        canonical: rN,
        givenPrefix: tN
      })), function(NN, nN, eN) {
        var tN = eN.prefix,
          ON = eN.iconName;
        if (NN || !tN || !ON) return {
          prefix: tN,
          iconName: ON
        };
        var VN = "fa" === nN ? Ce(ON) : {},
          uN = ye(tN, ON);
        ON = VN.iconName || uN || ON, "far" !== (tN = VN.prefix || tN) || he.far || !he.fas || an.autoFetchSvg || (tN = "fas");
        return {
          prefix: tN,
          iconName: ON
        }
      }(eN, tN, rN))
    }
    var Se = qN.filter((function(NN) {
        return NN !== yN || NN !== CN
      })),
      ke = Object.keys(Fn).filter((function(NN) {
        return NN !== yN
      })).map((function(NN) {
        return Object.keys(Fn[NN])
      })).flat();
    var Ue = function() {
        return function(NN, nN, eN) {
          return nN && ON(NN.prototype, nN), eN && ON(NN, eN), Object.defineProperty(NN, "prototype", {
            writable: !1
          }), NN
        }((function NN() {
          ! function(NN, nN) {
            if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
          }(this, NN), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var NN = this, nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
            var ON = eN.reduce(this._pullDefinitions, {});
            Object.keys(ON).forEach((function(nN) {
              NN.definitions[nN] = HN(HN({}, NN.definitions[nN] || {}), ON[nN]), Te(nN, ON[nN]);
              var eN = Cn[yN][nN];
              eN && Te(eN, ON[nN]), ce()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(NN, nN) {
            var eN = nN.prefix && nN.iconName && nN.icon ? {
              0: nN
            } : nN;
            return Object.keys(eN).map((function(nN) {
              var tN = eN[nN],
                ON = tN.prefix,
                VN = tN.iconName,
                uN = tN.icon,
                KN = uN[2];
              NN[ON] || (NN[ON] = {}), KN.length > 0 && KN.forEach((function(nN) {
                "string" === typeof nN && (NN[ON][nN] = uN)
              })), NN[ON][VN] = uN
            })), NN
          }
        }])
      }(),
      Qe = [],
      le = {},
      xe = {},
      ae = Object.keys(xe);

    function Pe(NN, nN) {
      for (var eN = arguments.length, tN = new Array(eN > 2 ? eN - 2 : 0), ON = 2; ON < eN; ON++) tN[ON - 2] = arguments[ON];
      return (le[NN] || []).forEach((function(NN) {
        nN = NN.apply(null, [nN].concat(tN))
      })), nN
    }

    function Ee(NN) {
      for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
      (le[NN] || []).forEach((function(NN) {
        NN.apply(null, eN)
      }))
    }

    function me() {
      var NN = arguments[0],
        nN = Array.prototype.slice.call(arguments, 1);
      return xe[NN] ? xe[NN].apply(null, nN) : void 0
    }

    function We(NN) {
      "fa" === NN.prefix && (NN.prefix = "fas");
      var nN = NN.iconName,
        eN = NN.prefix || Me();
      if (nN) return nN = ye(eN, nN) || nN, de(ze.definitions, eN, nN) || de(Ke.styles, eN, nN)
    }
    var ze = new Ue,
      qe = {
        i2svg: function() {
          var NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return GN ? (Ee("beforeI2svg", NN), me("pseudoElements2svg", NN), me("i2svg", NN)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var NN, nN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            eN = nN.autoReplaceSvgRoot;
          !1 === an.autoReplaceSvg && (an.autoReplaceSvg = !0), an.observeMutations = !0, NN = function() {
            Nt({
              autoReplaceSvgRoot: eN
            }), Ee("watch", nN)
          }, GN && (fe ? setTimeout(NN, 0) : He.push(NN))
        }
      },
      Ae = {
        noAuto: function() {
          an.autoReplaceSvg = !1, an.observeMutations = !1, Ee("noAuto")
        },
        config: an,
        dom: qe,
        parse: {
          icon: function(NN) {
            if (null === NN) return null;
            if ("object" === dN(NN) && NN.prefix && NN.iconName) return {
              prefix: NN.prefix,
              iconName: ye(NN.prefix, NN.iconName) || NN.iconName
            };
            if (Array.isArray(NN) && 2 === NN.length) {
              var nN = 0 === NN[1].indexOf("fa-") ? NN[1].slice(3) : NN[1],
                eN = De(NN[0]);
              return {
                prefix: eN,
                iconName: ye(eN, nN) || nN
              }
            }
            if ("string" === typeof NN && (NN.indexOf("".concat(an.cssPrefix, "-")) > -1 || NN.match(Dn))) {
              var tN = Ie(NN.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: tN.prefix || Me(),
                iconName: ye(tN.prefix, tN.iconName) || tN.iconName
              }
            }
            if ("string" === typeof NN) {
              var ON = Me();
              return {
                prefix: ON,
                iconName: ye(ON, NN) || NN
              }
            }
          }
        },
        library: ze,
        findIconDefinition: We,
        toHtml: re
      },
      Nt = function() {
        var NN = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          nN = void 0 === NN ? wN : NN;
        (Object.keys(Ke.styles).length > 0 || an.autoFetchSvg) && GN && an.autoReplaceSvg && Ae.dom.i2svg({
          node: nN
        })
      };

    function nt(NN, nN) {
      return Object.defineProperty(NN, "abstract", {
        get: nN
      }), Object.defineProperty(NN, "html", {
        get: function() {
          return NN.abstract.map((function(NN) {
            return re(NN)
          }))
        }
      }), Object.defineProperty(NN, "node", {
        get: function() {
          if (GN) {
            var nN = wN.createElement("div");
            return nN.innerHTML = NN.html, nN.children
          }
        }
      }), NN
    }

    function et(NN) {
      var nN = NN.icons,
        eN = nN.main,
        tN = nN.mask,
        ON = NN.prefix,
        VN = NN.iconName,
        uN = NN.transform,
        KN = NN.symbol,
        FN = NN.maskId,
        fN = NN.extra,
        rN = NN.watchable,
        dN = void 0 !== rN && rN,
        LN = tN.found ? tN : eN,
        BN = LN.width,
        jN = LN.height,
        TN = [an.replacementClass, VN ? "".concat(an.cssPrefix, "-").concat(VN) : ""].filter((function(NN) {
          return -1 === fN.classes.indexOf(NN)
        })).filter((function(NN) {
          return "" !== NN || !!NN
        })).concat(fN.classes).join(" "),
        hN = {
          children: [],
          attributes: HN(HN({}, fN.attributes), {}, {
            "data-prefix": ON,
            "data-icon": VN,
            class: TN,
            role: fN.attributes.role || "img",
            viewBox: "0 0 ".concat(BN, " ").concat(jN)
          })
        };
      (function(NN) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(nN) {
          return nN in NN
        }))
      })(fN.attributes) || fN.attributes["aria-hidden"] || (hN.attributes["aria-hidden"] = "true"), dN && (hN.attributes[Tn] = "");
      var RN = HN(HN({}, hN), {}, {
          prefix: ON,
          iconName: VN,
          main: eN,
          mask: tN,
          maskId: FN,
          transform: uN,
          symbol: KN,
          styles: HN({}, fN.styles)
        }),
        XN = tN.found && eN.found ? me("generateAbstractMask", RN) || {
          children: [],
          attributes: {}
        } : me("generateAbstractIcon", RN) || {
          children: [],
          attributes: {}
        },
        YN = XN.children,
        gN = XN.attributes;
      return RN.children = YN, RN.attributes = gN, KN ? function(NN) {
        var nN = NN.prefix,
          eN = NN.iconName,
          tN = NN.children,
          ON = NN.attributes,
          VN = NN.symbol,
          uN = !0 === VN ? "".concat(nN, "-").concat(an.cssPrefix, "-").concat(eN) : VN;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: HN(HN({}, ON), {}, {
              id: uN
            }),
            children: tN
          }]
        }]
      }(RN) : function(NN) {
        var nN = NN.children,
          eN = NN.main,
          tN = NN.mask,
          ON = NN.attributes,
          VN = NN.styles,
          uN = NN.transform;
        if (ne(uN) && eN.found && !tN.found) {
          var KN = {
            x: eN.width / eN.height / 2,
            y: .5
          };
          ON.style = Ne(HN(HN({}, VN), {}, {
            "transform-origin": "".concat(KN.x + uN.x / 16, "em ").concat(KN.y + uN.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: ON,
          children: nN
        }]
      }(RN)
    }

    function tt(NN) {
      var nN = NN.content,
        eN = NN.width,
        tN = NN.height,
        ON = NN.transform,
        VN = NN.extra,
        uN = NN.watchable,
        KN = void 0 !== uN && uN,
        FN = HN(HN({}, VN.attributes), {}, {
          class: VN.classes.join(" ")
        });
      KN && (FN[Tn] = "");
      var fN = HN({}, VN.styles);
      ne(ON) && (fN.transform = function(NN) {
        var nN = NN.transform,
          eN = NN.width,
          tN = void 0 === eN ? 16 : eN,
          ON = NN.height,
          VN = void 0 === ON ? 16 : ON,
          uN = NN.startCentered,
          KN = void 0 !== uN && uN,
          HN = "";
        return HN += KN && sN ? "translate(".concat(nN.x / En - tN / 2, "em, ").concat(nN.y / En - VN / 2, "em) ") : KN ? "translate(calc(-50% + ".concat(nN.x / En, "em), calc(-50% + ").concat(nN.y / En, "em)) ") : "translate(".concat(nN.x / En, "em, ").concat(nN.y / En, "em) "), HN += "scale(".concat(nN.size / En * (nN.flipX ? -1 : 1), ", ").concat(nN.size / En * (nN.flipY ? -1 : 1), ") "), HN + "rotate(".concat(nN.rotate, "deg) ")
      }({
        transform: ON,
        startCentered: !0,
        width: eN,
        height: tN
      }), fN["-webkit-transform"] = fN.transform);
      var rN = Ne(fN);
      rN.length > 0 && (FN.style = rN);
      var dN = [];
      return dN.push({
        tag: "span",
        attributes: FN,
        children: [nN]
      }), dN
    }
    var Ot = Ke.styles;

    function Vt(NN) {
      var nN = NN[0],
        eN = NN[1],
        tN = FN(NN.slice(4), 1)[0];
      return {
        found: !0,
        width: nN,
        height: eN,
        icon: Array.isArray(tN) ? {
          tag: "g",
          attributes: {
            class: "".concat(an.cssPrefix, "-").concat(Sn.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(an.cssPrefix, "-").concat(Sn.SECONDARY),
              fill: "currentColor",
              d: tN[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(an.cssPrefix, "-").concat(Sn.PRIMARY),
              fill: "currentColor",
              d: tN[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: tN
          }
        }
      }
    }
    var ut = {
      found: !1,
      width: 512,
      height: 512
    };

    function Kt(NN, nN) {
      var eN = nN;
      return "fa" === nN && null !== an.styleDefault && (nN = Me()), new Promise((function(tN, ON) {
        if ("fa" === eN) {
          var VN = Ce(NN) || {};
          NN = VN.iconName || NN, nN = VN.prefix || nN
        }
        if (NN && nN && Ot[nN] && Ot[nN][NN]) return tN(Vt(Ot[nN][NN]));
        ! function(NN, nN) {
          wn || an.showMissingIcons || !NN || console.error('Icon with name "'.concat(NN, '" and prefix "').concat(nN, '" is missing.'))
        }(NN, nN), tN(HN(HN({}, ut), {}, {
          icon: an.showMissingIcons && NN && me("missingIconAbstract") || {}
        }))
      }))
    }
    var Ht = function() {},
      Ft = an.measurePerformance && bN && bN.mark && bN.measure ? bN : {
        mark: Ht,
        measure: Ht
      },
      ft = 'FA "7.2.0"',
      rt = function(NN) {
        Ft.mark("".concat(ft, " ").concat(NN, " ends")), Ft.measure("".concat(ft, " ").concat(NN), "".concat(ft, " ").concat(NN, " begins"), "".concat(ft, " ").concat(NN, " ends"))
      },
      dt = function(NN) {
        return Ft.mark("".concat(ft, " ").concat(NN, " begins")),
          function() {
            return rt(NN)
          }
      },
      Lt = function() {};

    function Bt(NN) {
      return "string" === typeof(NN.getAttribute ? NN.getAttribute(Tn) : null)
    }

    function jt(NN) {
      return wN.createElementNS("http://www.w3.org/2000/svg", NN)
    }

    function Tt(NN) {
      return wN.createElement(NN)
    }

    function ht(NN) {
      var nN = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        eN = void 0 === nN ? "svg" === NN.tag ? jt : Tt : nN;
      if ("string" === typeof NN) return wN.createTextNode(NN);
      var tN = eN(NN.tag);
      return Object.keys(NN.attributes || []).forEach((function(nN) {
        tN.setAttribute(nN, NN.attributes[nN])
      })), (NN.children || []).forEach((function(NN) {
        tN.appendChild(ht(NN, {
          ceFn: eN
        }))
      })), tN
    }
    var Rt = {
      replace: function(NN) {
        var nN = NN[0];
        if (nN.parentNode)
          if (NN[1].forEach((function(NN) {
              nN.parentNode.insertBefore(ht(NN), nN)
            })), null === nN.getAttribute(Tn) && an.keepOriginalSource) {
            var eN = wN.createComment(function(NN) {
              var nN = " ".concat(NN.outerHTML, " ");
              return "".concat(nN, "Font Awesome fontawesome.com ")
            }(nN));
            nN.parentNode.replaceChild(eN, nN)
          } else nN.remove()
      },
      nest: function(NN) {
        var nN = NN[0],
          eN = NN[1];
        if (~qn(nN).indexOf(an.replacementClass)) return Rt.replace(NN);
        var tN = new RegExp("".concat(an.cssPrefix, "-.*"));
        if (delete eN[0].attributes.id, eN[0].attributes.class) {
          var ON = eN[0].attributes.class.split(" ").reduce((function(NN, nN) {
            return nN === an.replacementClass || nN.match(tN) ? NN.toSvg.push(nN) : NN.toNode.push(nN), NN
          }), {
            toNode: [],
            toSvg: []
          });
          eN[0].attributes.class = ON.toSvg.join(" "), 0 === ON.toNode.length ? nN.removeAttribute("class") : nN.setAttribute("class", ON.toNode.join(" "))
        }
        var VN = eN.map((function(NN) {
          return re(NN)
        })).join("\n");
        nN.setAttribute(Tn, ""), nN.innerHTML = VN
      }
    };

    function Xt(NN) {
      NN()
    }

    function Yt(NN, nN) {
      var eN = "function" === typeof nN ? nN : Lt;
      if (0 === NN.length) eN();
      else {
        var tN = Xt;
        "async" === an.mutateApproach && (tN = iN.requestAnimationFrame || Xt), tN((function() {
          var nN = !0 === an.autoReplaceSvg ? Rt.replace : Rt[an.autoReplaceSvg] || Rt.replace,
            tN = dt("mutate");
          NN.map(nN), tN(), eN()
        }))
      }
    }
    var gt = !1;

    function Jt() {
      gt = !0
    }

    function it() {
      gt = !1
    }
    var wt = null;

    function Zt(NN) {
      if (ZN && an.observeMutations) {
        var nN = NN.treeCallback,
          eN = void 0 === nN ? Lt : nN,
          tN = NN.nodeCallback,
          ON = void 0 === tN ? Lt : tN,
          VN = NN.pseudoElementsCallback,
          uN = void 0 === VN ? Lt : VN,
          KN = NN.observeMutationsRoot,
          HN = void 0 === KN ? wN : KN;
        wt = new ZN((function(NN) {
          if (!gt) {
            var nN = Me();
            zn(NN).forEach((function(NN) {
              if ("childList" === NN.type && NN.addedNodes.length > 0 && !Bt(NN.addedNodes[0]) && (an.searchPseudoElements && uN(NN.target), eN(NN.target)), "attributes" === NN.type && NN.target.parentNode && an.searchPseudoElements && uN([NN.target], !0), "attributes" === NN.type && Bt(NN.target) && ~In.indexOf(NN.attributeName))
                if ("class" === NN.attributeName && function(NN) {
                    var nN = NN.getAttribute ? NN.getAttribute(Rn) : null,
                      eN = NN.getAttribute ? NN.getAttribute(Xn) : null;
                    return nN && eN
                  }(NN.target)) {
                  var tN = Ie(qn(NN.target)),
                    VN = tN.prefix,
                    KN = tN.iconName;
                  NN.target.setAttribute(Rn, VN || nN), KN && NN.target.setAttribute(Xn, KN)
                } else(HN = NN.target) && HN.classList && HN.classList.contains && HN.classList.contains(an.replacementClass) && ON(NN.target);
              var HN
            }))
          }
        })), GN && wt.observe(HN, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function bt(NN) {
      var nN, eN, tN = NN.getAttribute("data-prefix"),
        ON = NN.getAttribute("data-icon"),
        VN = void 0 !== NN.innerText ? NN.innerText.trim() : "",
        uN = Ie(qn(NN));
      return uN.prefix || (uN.prefix = Me()), tN && ON && (uN.prefix = tN, uN.iconName = ON), uN.iconName && uN.prefix || (uN.prefix && VN.length > 0 && (uN.iconName = (nN = uN.prefix, eN = NN.innerText, (ie[nN] || {})[eN] || oe(uN.prefix, Be(NN.innerText)))), !uN.iconName && an.autoFetchSvg && NN.firstChild && NN.firstChild.nodeType === Node.TEXT_NODE && (uN.iconName = NN.firstChild.data)), uN
    }

    function Gt(NN) {
      var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        eN = bt(NN),
        tN = eN.iconName,
        ON = eN.prefix,
        VN = eN.rest,
        uN = function(NN) {
          return zn(NN.attributes).reduce((function(NN, nN) {
            return "class" !== NN.name && "style" !== NN.name && (NN[nN.name] = nN.value), NN
          }), {})
        }(NN),
        KN = Pe("parseNodeAttributes", {}, NN),
        FN = nN.styleParser ? function(NN) {
          var nN = NN.getAttribute("style"),
            eN = [];
          return nN && (eN = nN.split(";").reduce((function(NN, nN) {
            var eN = nN.split(":"),
              tN = eN[0],
              ON = eN.slice(1);
            return tN && ON.length > 0 && (NN[tN] = ON.join(":").trim()), NN
          }), {})), eN
        }(NN) : [];
      return HN({
        iconName: tN,
        prefix: ON,
        transform: mn,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: VN,
          styles: FN,
          attributes: uN
        }
      }, KN)
    }
    var st = Ke.styles;

    function ct(NN) {
      var nN = "nest" === an.autoReplaceSvg ? Gt(NN, {
        styleParser: !1
      }) : Gt(NN);
      return ~nN.extra.classes.indexOf(pn) ? me("generateLayersText", NN, nN) : me("generateSvgReplacementMutation", NN, nN)
    }

    function ot(NN) {
      var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!GN) return Promise.resolve();
      var eN = wN.documentElement.classList,
        tN = function(NN) {
          return eN.add("".concat(Yn, "-").concat(NN))
        },
        ON = function(NN) {
          return eN.remove("".concat(Yn, "-").concat(NN))
        },
        VN = an.autoFetchSvg ? [].concat(fN(Nn), fN(fn)) : oN.concat(Object.keys(st));
      VN.includes("fa") || VN.push("fa");
      var uN = [".".concat(pn, ":not([").concat(Tn, "])")].concat(VN.map((function(NN) {
        return ".".concat(NN, ":not([").concat(Tn, "])")
      }))).join(", ");
      if (0 === uN.length) return Promise.resolve();
      var KN = [];
      try {
        KN = zn(NN.querySelectorAll(uN))
      } catch (rN) {}
      if (!(KN.length > 0)) return Promise.resolve();
      tN("pending"), ON("complete");
      var HN = dt("onTree"),
        FN = KN.reduce((function(NN, nN) {
          try {
            var eN = ct(nN);
            eN && NN.push(eN)
          } catch (rN) {
            wn || "MissingIcon" === rN.name && console.error(rN)
          }
          return NN
        }), []);
      return new Promise((function(NN, eN) {
        Promise.all(FN).then((function(eN) {
          Yt(eN, (function() {
            tN("active"), tN("complete"), ON("pending"), "function" === typeof nN && nN(), HN(), NN()
          }))
        })).catch((function(NN) {
          HN(), eN(NN)
        }))
      }))
    }

    function yt(NN) {
      var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      ct(NN).then((function(NN) {
        NN && Yt([NN], nN)
      }))
    }
    var Ct = function(NN) {
        var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eN = nN.transform,
          tN = void 0 === eN ? mn : eN,
          ON = nN.symbol,
          VN = void 0 !== ON && ON,
          uN = nN.mask,
          KN = void 0 === uN ? null : uN,
          FN = nN.maskId,
          fN = void 0 === FN ? null : FN,
          rN = nN.classes,
          dN = void 0 === rN ? [] : rN,
          LN = nN.attributes,
          BN = void 0 === LN ? {} : LN,
          jN = nN.styles,
          TN = void 0 === jN ? {} : jN;
        if (NN) {
          var hN = NN.prefix,
            RN = NN.iconName,
            XN = NN.icon;
          return nt(HN({
            type: "icon"
          }, NN), (function() {
            return Ee("beforeDOMElementCreation", {
              iconDefinition: NN,
              params: nN
            }), et({
              icons: {
                main: Vt(XN),
                mask: KN ? Vt(KN.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: hN,
              iconName: RN,
              transform: HN(HN({}, mn), tN),
              symbol: VN,
              maskId: fN,
              extra: {
                attributes: BN,
                styles: TN,
                classes: dN
              }
            })
          }))
        }
      },
      Mt = {
        mixout: function() {
          return {
            icon: (NN = Ct, function(nN) {
              var eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                tN = (nN || {}).icon ? nN : We(nN || {}),
                ON = eN.mask;
              return ON && (ON = (ON || {}).icon ? ON : We(ON || {})), NN(tN, HN(HN({}, eN), {}, {
                mask: ON
              }))
            })
          };
          var NN
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(NN) {
              return NN.treeCallback = ot, NN.nodeCallback = yt, NN
            }
          }
        },
        provides: function(NN) {
          NN.i2svg = function(NN) {
            var nN = NN.node,
              eN = void 0 === nN ? wN : nN,
              tN = NN.callback;
            return ot(eN, void 0 === tN ? function() {} : tN)
          }, NN.generateSvgReplacementMutation = function(NN, nN) {
            var eN = nN.iconName,
              tN = nN.prefix,
              ON = nN.transform,
              VN = nN.symbol,
              uN = nN.mask,
              KN = nN.maskId,
              HN = nN.extra;
            return new Promise((function(nN, fN) {
              Promise.all([Kt(eN, tN), uN.iconName ? Kt(uN.iconName, uN.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(uN) {
                var fN = FN(uN, 2),
                  rN = fN[0],
                  dN = fN[1];
                nN([NN, et({
                  icons: {
                    main: rN,
                    mask: dN
                  },
                  prefix: tN,
                  iconName: eN,
                  transform: ON,
                  symbol: VN,
                  maskId: KN,
                  extra: HN,
                  watchable: !0
                })])
              })).catch(fN)
            }))
          }, NN.generateAbstractIcon = function(NN) {
            var nN, eN = NN.children,
              tN = NN.attributes,
              ON = NN.main,
              VN = NN.transform,
              uN = Ne(NN.styles);
            return uN.length > 0 && (tN.style = uN), ne(VN) && (nN = me("generateAbstractTransformGrouping", {
              main: ON,
              transform: VN,
              containerWidth: ON.width,
              iconWidth: ON.width
            })), eN.push(nN || ON.icon), {
              children: eN,
              attributes: tN
            }
          }
        }
      },
      Dt = {
        mixout: function() {
          return {
            layer: function(NN) {
              var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                eN = nN.classes,
                tN = void 0 === eN ? [] : eN;
              return nt({
                type: "layer"
              }, (function() {
                Ee("beforeDOMElementCreation", {
                  assembler: NN,
                  params: nN
                });
                var eN = [];
                return NN((function(NN) {
                  Array.isArray(NN) ? NN.map((function(NN) {
                    eN = eN.concat(NN.abstract)
                  })) : eN = eN.concat(NN.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(an.cssPrefix, "-layers")].concat(fN(tN)).join(" ")
                  },
                  children: eN
                }]
              }))
            }
          }
        }
      },
      pt = {
        mixout: function() {
          return {
            counter: function(NN) {
              var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                eN = nN.title,
                tN = void 0 === eN ? null : eN,
                ON = nN.classes,
                VN = void 0 === ON ? [] : ON,
                uN = nN.attributes,
                KN = void 0 === uN ? {} : uN,
                FN = nN.styles,
                rN = void 0 === FN ? {} : FN;
              return nt({
                type: "counter",
                content: NN
              }, (function() {
                return Ee("beforeDOMElementCreation", {
                    content: NN,
                    params: nN
                  }),
                  function(NN) {
                    var nN = NN.content,
                      eN = NN.extra,
                      tN = HN(HN({}, eN.attributes), {}, {
                        class: eN.classes.join(" ")
                      }),
                      ON = Ne(eN.styles);
                    ON.length > 0 && (tN.style = ON);
                    var VN = [];
                    return VN.push({
                      tag: "span",
                      attributes: tN,
                      children: [nN]
                    }), VN
                  }({
                    content: NN.toString(),
                    title: tN,
                    extra: {
                      attributes: KN,
                      styles: rN,
                      classes: ["".concat(an.cssPrefix, "-layers-counter")].concat(fN(VN))
                    }
                  })
              }))
            }
          }
        }
      },
      vt = {
        mixout: function() {
          return {
            text: function(NN) {
              var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                eN = nN.transform,
                tN = void 0 === eN ? mn : eN,
                ON = nN.classes,
                VN = void 0 === ON ? [] : ON,
                uN = nN.attributes,
                KN = void 0 === uN ? {} : uN,
                FN = nN.styles,
                rN = void 0 === FN ? {} : FN;
              return nt({
                type: "text",
                content: NN
              }, (function() {
                return Ee("beforeDOMElementCreation", {
                  content: NN,
                  params: nN
                }), tt({
                  content: NN,
                  transform: HN(HN({}, mn), tN),
                  extra: {
                    attributes: KN,
                    styles: rN,
                    classes: ["".concat(an.cssPrefix, "-layers-text")].concat(fN(VN))
                  }
                })
              }))
            }
          }
        },
        provides: function(NN) {
          NN.generateLayersText = function(NN, nN) {
            var eN = nN.transform,
              tN = nN.extra,
              ON = null,
              VN = null;
            if (sN) {
              var uN = parseInt(getComputedStyle(NN).fontSize, 10),
                KN = NN.getBoundingClientRect();
              ON = KN.width / uN, VN = KN.height / uN
            }
            return Promise.resolve([NN, tt({
              content: NN.innerHTML,
              width: ON,
              height: VN,
              transform: eN,
              extra: tN,
              watchable: !0
            })])
          }
        }
      },
      It = new RegExp('"', "ug"),
      St = [1105920, 1112319],
      kt = HN(HN(HN(HN({}, {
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
      Ut = Object.keys(kt).reduce((function(NN, nN) {
        return NN[nN.toLowerCase()] = kt[nN], NN
      }), {}),
      Qt = Object.keys(Ut).reduce((function(NN, nN) {
        var eN = Ut[nN];
        return NN[nN] = eN[900] || fN(Object.entries(eN))[0][1], NN
      }), {});

    function lt(NN, nN) {
      var eN = "".concat("data-fa-pseudo-element-pending").concat(nN.replace(":", "-"));
      return new Promise((function(tN, ON) {
        if (null !== NN.getAttribute(eN)) return tN();
        var VN = zn(NN.children).filter((function(NN) {
            return NN.getAttribute(hn) === nN
          }))[0],
          uN = iN.getComputedStyle(NN, nN),
          KN = uN.getPropertyValue("font-family"),
          FN = KN.match(vn),
          rN = uN.getPropertyValue("font-weight"),
          dN = uN.getPropertyValue("content");
        if (VN && !FN) return NN.removeChild(VN), tN();
        if (FN && "none" !== dN && "" !== dN) {
          var LN = uN.getPropertyValue("content"),
            BN = function(NN, nN) {
              var eN = NN.replace(/^['"]|['"]$/g, "").toLowerCase(),
                tN = parseInt(nN),
                ON = isNaN(tN) ? "normal" : tN;
              return (Ut[eN] || {})[ON] || Qt[eN]
            }(KN, rN),
            jN = function(NN) {
              return Be(fN(NN.replace(It, ""))[0] || "")
            }(LN),
            TN = FN[0].startsWith("FontAwesome"),
            hN = function(NN) {
              var nN = NN.getPropertyValue("font-feature-settings").includes("ss01"),
                eN = NN.getPropertyValue("content").replace(It, ""),
                tN = eN.codePointAt(0),
                ON = tN >= St[0] && tN <= St[1],
                VN = 2 === eN.length && eN[0] === eN[1];
              return ON || VN || nN
            }(uN),
            RN = oe(BN, jN),
            XN = RN;
          if (TN) {
            var YN = function(NN) {
              var nN = Ze[NN],
                eN = oe("fas", NN);
              return nN || (eN ? {
                prefix: "fas",
                iconName: eN
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(jN);
            YN.iconName && YN.prefix && (RN = YN.iconName, BN = YN.prefix)
          }
          if (!RN || hN || VN && VN.getAttribute(Rn) === BN && VN.getAttribute(Xn) === XN) tN();
          else {
            NN.setAttribute(eN, XN), VN && NN.removeChild(VN);
            var gN = {
                iconName: null,
                prefix: null,
                transform: mn,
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
              JN = gN.extra;
            JN.attributes[hn] = nN, Kt(RN, BN).then((function(ON) {
              var VN = et(HN(HN({}, gN), {}, {
                  icons: {
                    main: ON,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: BN,
                  iconName: XN,
                  extra: JN,
                  watchable: !0
                })),
                uN = wN.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === nN ? NN.insertBefore(uN, NN.firstChild) : NN.appendChild(uN), uN.outerHTML = VN.map((function(NN) {
                return re(NN)
              })).join("\n"), NN.removeAttribute(eN), tN()
            })).catch(ON)
          }
        } else tN()
      }))
    }

    function xt(NN) {
      return Promise.all([lt(NN, "::before"), lt(NN, "::after")])
    }

    function Pt(NN) {
      return NN.parentNode !== document.head && !~gn.indexOf(NN.tagName.toUpperCase()) && !NN.getAttribute(hn) && (!NN.parentNode || "svg" !== NN.parentNode.tagName)
    }
    var Et = function(NN) {
        return !!NN && Jn.some((function(nN) {
          return NN.includes(nN)
        }))
      },
      mt = function(NN) {
        if (!NN) return [];
        var nN = new Set,
          eN = NN.split(/,(?![^()]*\))/).map((function(NN) {
            return NN.trim()
          }));
        eN = eN.flatMap((function(NN) {
          return NN.includes("(") ? NN : NN.split(",").map((function(NN) {
            return NN.trim()
          }))
        }));
        var tN, ON = VN(eN);
        try {
          for (ON.s(); !(tN = ON.n()).done;) {
            var uN = tN.value;
            if (Et(uN)) {
              var KN = Jn.reduce((function(NN, nN) {
                return NN.replace(nN, "")
              }), uN);
              "" !== KN && "*" !== KN && nN.add(KN)
            }
          }
        } catch (HN) {
          ON.e(HN)
        } finally {
          ON.f()
        }
        return nN
      };

    function Wt(NN) {
      if (GN) {
        var nN;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) nN = NN;
        else if (an.searchPseudoElementsFullScan) nN = NN.querySelectorAll("*");
        else {
          var eN, tN = new Set,
            ON = VN(document.styleSheets);
          try {
            for (ON.s(); !(eN = ON.n()).done;) {
              var uN = eN.value;
              try {
                var KN, HN = VN(uN.cssRules);
                try {
                  for (HN.s(); !(KN = HN.n()).done;) {
                    var FN, fN = KN.value,
                      rN = VN(mt(fN.selectorText));
                    try {
                      for (rN.s(); !(FN = rN.n()).done;) {
                        var dN = FN.value;
                        tN.add(dN)
                      }
                    } catch (BN) {
                      rN.e(BN)
                    } finally {
                      rN.f()
                    }
                  }
                } catch (BN) {
                  HN.e(BN)
                } finally {
                  HN.f()
                }
              } catch (jN) {
                an.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(uN.href, " (").concat(jN.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (BN) {
            ON.e(BN)
          } finally {
            ON.f()
          }
          if (!tN.size) return;
          var LN = Array.from(tN).join(", ");
          try {
            nN = NN.querySelectorAll(LN)
          } catch (TN) {}
        }
        return new Promise((function(NN, eN) {
          var tN = zn(nN).filter(Pt).map(xt),
            ON = dt("searchPseudoElements");
          Jt(), Promise.all(tN).then((function() {
            ON(), it(), NN()
          })).catch((function() {
            ON(), it(), eN()
          }))
        }))
      }
    }
    var zt = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(NN) {
              return NN.pseudoElementsCallback = Wt, NN
            }
          }
        },
        provides: function(NN) {
          NN.pseudoElements2svg = function(NN) {
            var nN = NN.node,
              eN = void 0 === nN ? wN : nN;
            an.searchPseudoElements && Wt(eN)
          }
        }
      },
      qt = !1,
      At = function(NN) {
        return NN.toLowerCase().split(" ").reduce((function(NN, nN) {
          var eN = nN.toLowerCase().split("-"),
            tN = eN[0],
            ON = eN.slice(1).join("-");
          if (tN && "h" === ON) return NN.flipX = !0, NN;
          if (tN && "v" === ON) return NN.flipY = !0, NN;
          if (ON = parseFloat(ON), isNaN(ON)) return NN;
          switch (tN) {
            case "grow":
              NN.size = NN.size + ON;
              break;
            case "shrink":
              NN.size = NN.size - ON;
              break;
            case "left":
              NN.x = NN.x - ON;
              break;
            case "right":
              NN.x = NN.x + ON;
              break;
            case "up":
              NN.y = NN.y - ON;
              break;
            case "down":
              NN.y = NN.y + ON;
              break;
            case "rotate":
              NN.rotate = NN.rotate + ON
          }
          return NN
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      NO = {
        mixout: function() {
          return {
            parse: {
              transform: function(NN) {
                return At(NN)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(NN, nN) {
              var eN = nN.getAttribute("data-fa-transform");
              return eN && (NN.transform = At(eN)), NN
            }
          }
        },
        provides: function(NN) {
          NN.generateAbstractTransformGrouping = function(NN) {
            var nN = NN.main,
              eN = NN.transform,
              tN = NN.containerWidth,
              ON = NN.iconWidth,
              VN = {
                transform: "translate(".concat(tN / 2, " 256)")
              },
              uN = "translate(".concat(32 * eN.x, ", ").concat(32 * eN.y, ") "),
              KN = "scale(".concat(eN.size / 16 * (eN.flipX ? -1 : 1), ", ").concat(eN.size / 16 * (eN.flipY ? -1 : 1), ") "),
              FN = "rotate(".concat(eN.rotate, " 0 0)"),
              fN = {
                outer: VN,
                inner: {
                  transform: "".concat(uN, " ").concat(KN, " ").concat(FN)
                },
                path: {
                  transform: "translate(".concat(ON / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: HN({}, fN.outer),
              children: [{
                tag: "g",
                attributes: HN({}, fN.inner),
                children: [{
                  tag: nN.icon.tag,
                  children: nN.icon.children,
                  attributes: HN(HN({}, nN.icon.attributes), fN.path)
                }]
              }]
            }
          }
        }
      },
      nO = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function eO(NN) {
      var nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return NN.attributes && (NN.attributes.fill || nN) && (NN.attributes.fill = "black"), NN
    }
    var tO = {
        hooks: function() {
          return {
            parseNodeAttributes: function(NN, nN) {
              var eN = nN.getAttribute("data-fa-mask"),
                tN = eN ? Ie(eN.split(" ").map((function(NN) {
                  return NN.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return tN.prefix || (tN.prefix = Me()), NN.mask = tN, NN.maskId = nN.getAttribute("data-fa-mask-id"), NN
            }
          }
        },
        provides: function(NN) {
          NN.generateAbstractMask = function(NN) {
            var nN, eN = NN.children,
              tN = NN.attributes,
              ON = NN.main,
              VN = NN.mask,
              uN = NN.maskId,
              KN = NN.transform,
              FN = ON.width,
              fN = ON.icon,
              rN = VN.width,
              dN = VN.icon,
              LN = function(NN) {
                var nN = NN.transform,
                  eN = NN.containerWidth,
                  tN = NN.iconWidth,
                  ON = {
                    transform: "translate(".concat(eN / 2, " 256)")
                  },
                  VN = "translate(".concat(32 * nN.x, ", ").concat(32 * nN.y, ") "),
                  uN = "scale(".concat(nN.size / 16 * (nN.flipX ? -1 : 1), ", ").concat(nN.size / 16 * (nN.flipY ? -1 : 1), ") "),
                  KN = "rotate(".concat(nN.rotate, " 0 0)");
                return {
                  outer: ON,
                  inner: {
                    transform: "".concat(VN, " ").concat(uN, " ").concat(KN)
                  },
                  path: {
                    transform: "translate(".concat(tN / 2 * -1, " -256)")
                  }
                }
              }({
                transform: KN,
                containerWidth: rN,
                iconWidth: FN
              }),
              BN = {
                tag: "rect",
                attributes: HN(HN({}, nO), {}, {
                  fill: "white"
                })
              },
              jN = fN.children ? {
                children: fN.children.map(eO)
              } : {},
              TN = {
                tag: "g",
                attributes: HN({}, LN.inner),
                children: [eO(HN({
                  tag: fN.tag,
                  attributes: HN(HN({}, fN.attributes), LN.path)
                }, jN))]
              },
              hN = {
                tag: "g",
                attributes: HN({}, LN.outer),
                children: [TN]
              },
              RN = "mask-".concat(uN || Wn()),
              XN = "clip-".concat(uN || Wn()),
              YN = {
                tag: "mask",
                attributes: HN(HN({}, nO), {}, {
                  id: RN,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [BN, hN]
              },
              gN = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: XN
                  },
                  children: (nN = dN, "g" === nN.tag ? nN.children : [nN])
                }, YN]
              };
            return eN.push(gN, {
              tag: "rect",
              attributes: HN({
                fill: "currentColor",
                "clip-path": "url(#".concat(XN, ")"),
                mask: "url(#".concat(RN, ")")
              }, nO)
            }), {
              children: eN,
              attributes: tN
            }
          }
        }
      },
      OO = {
        provides: function(NN) {
          var nN = !1;
          iN.matchMedia && (nN = iN.matchMedia("(prefers-reduced-motion: reduce)").matches), NN.missingIconAbstract = function() {
            var NN = [],
              eN = {
                fill: "currentColor"
              },
              tN = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            NN.push({
              tag: "path",
              attributes: HN(HN({}, eN), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var ON = HN(HN({}, tN), {}, {
                attributeName: "opacity"
              }),
              VN = {
                tag: "circle",
                attributes: HN(HN({}, eN), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return nN || VN.children.push({
              tag: "animate",
              attributes: HN(HN({}, tN), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: HN(HN({}, ON), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), NN.push(VN), NN.push({
              tag: "path",
              attributes: HN(HN({}, eN), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: nN ? [] : [{
                tag: "animate",
                attributes: HN(HN({}, ON), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), nN || NN.push({
              tag: "path",
              attributes: HN(HN({}, eN), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: HN(HN({}, ON), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: NN
            }
          }
        }
      };
    ! function(NN, nN) {
      var eN = nN.mixoutsTo;
      Qe = NN, le = {}, Object.keys(xe).forEach((function(NN) {
        -1 === ae.indexOf(NN) && delete xe[NN]
      })), Qe.forEach((function(NN) {
        var nN = NN.mixout ? NN.mixout() : {};
        if (Object.keys(nN).forEach((function(NN) {
            "function" === typeof nN[NN] && (eN[NN] = nN[NN]), "object" === dN(nN[NN]) && Object.keys(nN[NN]).forEach((function(tN) {
              eN[NN] || (eN[NN] = {}), eN[NN][tN] = nN[NN][tN]
            }))
          })), NN.hooks) {
          var tN = NN.hooks();
          Object.keys(tN).forEach((function(NN) {
            le[NN] || (le[NN] = []), le[NN].push(tN[NN])
          }))
        }
        NN.provides && NN.provides(xe)
      }))
    }([Ve, Mt, Dt, pt, vt, zt, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Jt(), qt = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Zt(Pe("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            wt && wt.disconnect()
          },
          watch: function(NN) {
            var nN = NN.observeMutationsRoot;
            qt ? it() : Zt(Pe("mutationObserverCallbacks", {
              observeMutationsRoot: nN
            }))
          }
        }
      }
    }, NO, tO, OO, {
      hooks: function() {
        return {
          parseNodeAttributes: function(NN, nN) {
            var eN = nN.getAttribute("data-fa-symbol"),
              tN = null !== eN && ("" === eN || eN);
            return NN.symbol = tN, NN
          }
        }
      }
    }], {
      mixoutsTo: Ae
    });
    var VO = Ae.noAuto,
      uO = Ae.config,
      KO = Ae.library,
      HO = Ae.dom,
      FO = Ae.parse,
      fO = Ae.findIconDefinition,
      rO = Ae.toHtml,
      dO = Ae.icon,
      LO = Ae.layer,
      BO = Ae.text,
      jO = Ae.counter
  },
  9247: NN => {
    NN.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);