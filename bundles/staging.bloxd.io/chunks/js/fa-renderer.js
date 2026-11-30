/*! For license information please see u1vbvt.fa-renderer.d605bdb1.chunk.js.LICENSE.txt */
export const id = 39;
export const ids = [39];
export const modules = {
  8016: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      FontAwesomeIcon: () => uC
    });
    var oC = lC(8010),
      aC = lC(6128),
      PC = lC.n(aC),
      AC = lC(81);

    function KC(CC, DC) {
      (null == DC || DC > CC.length) && (DC = CC.length);
      for (var lC = 0, oC = Array(DC); lC < DC; lC++) oC[lC] = CC[lC];
      return oC
    }

    function LC(CC, DC, lC) {
      return (DC = function(CC) {
        var DC = function(CC, DC) {
          if ("object" != typeof CC || !CC) return CC;
          var lC = CC[Symbol.toPrimitive];
          if (void 0 !== lC) {
            var oC = lC.call(CC, DC || "default");
            if ("object" != typeof oC) return oC;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === DC ? String : Number)(CC)
        }(CC, "string");
        return "symbol" == typeof DC ? DC : DC + ""
      }(DC)) in CC ? Object.defineProperty(CC, DC, {
        value: lC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[DC] = lC, CC
    }

    function vC(CC, DC) {
      var lC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var oC = Object.getOwnPropertySymbols(CC);
        DC && (oC = oC.filter((function(DC) {
          return Object.getOwnPropertyDescriptor(CC, DC).enumerable
        }))), lC.push.apply(lC, oC)
      }
      return lC
    }

    function bC(CC) {
      for (var DC = 1; DC < arguments.length; DC++) {
        var lC = null != arguments[DC] ? arguments[DC] : {};
        DC % 2 ? vC(Object(lC), !0).forEach((function(DC) {
          LC(CC, DC, lC[DC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : vC(Object(lC)).forEach((function(DC) {
          Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
        }))
      }
      return CC
    }

    function cC(CC, DC) {
      return function(CC) {
        if (Array.isArray(CC)) return CC
      }(CC) || function(CC, DC) {
        var lC = null == CC ? null : "undefined" != typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
        if (null != lC) {
          var oC, aC, PC, AC, KC = [],
            LC = !0,
            vC = !1;
          try {
            if (PC = (lC = lC.call(CC)).next, 0 === DC) {
              if (Object(lC) !== lC) return;
              LC = !1
            } else
              for (; !(LC = (oC = PC.call(lC)).done) && (KC.push(oC.value), KC.length !== DC); LC = !0);
          } catch (CC) {
            vC = !0, aC = CC
          } finally {
            try {
              if (!LC && null != lC.return && (AC = lC.return(), Object(AC) !== AC)) return
            } finally {
              if (vC) throw aC
            }
          }
          return KC
        }
      }(CC, DC) || QC(CC, DC) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hC(CC) {
      return function(CC) {
        if (Array.isArray(CC)) return KC(CC)
      }(CC) || function(CC) {
        if ("undefined" != typeof Symbol && null != CC[Symbol.iterator] || null != CC["@@iterator"]) return Array.from(CC)
      }(CC) || QC(CC) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kC(CC) {
      return kC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, kC(CC)
    }

    function QC(CC, DC) {
      if (CC) {
        if ("string" == typeof CC) return KC(CC, DC);
        var lC = {}.toString.call(CC).slice(8, -1);
        return "Object" === lC && CC.constructor && (lC = CC.constructor.name), "Map" === lC || "Set" === lC ? Array.from(CC) : "Arguments" === lC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(lC) ? KC(CC, DC) : void 0
      }
    }
    var rC;
    try {
      var yC = lC(8018);
      rC = yC.version
    } catch (SC) {
      rC = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function iC(CC) {
      var DC = CC.beat,
        lC = CC.fade,
        oC = CC.beatFade,
        aC = CC.bounce,
        PC = CC.shake,
        AC = CC.flash,
        KC = CC.spin,
        vC = CC.spinPulse,
        bC = CC.spinReverse,
        hC = CC.pulse,
        kC = CC.fixedWidth,
        QC = CC.inverse,
        yC = CC.border,
        iC = CC.listItem,
        XC = CC.flip,
        RC = CC.size,
        EC = CC.rotation,
        xC = CC.pull,
        nC = CC.swapOpacity,
        wC = CC.rotateBy,
        uC = CC.widthAuto,
        jC = function(CC, DC) {
          for (var lC = cC(CC.split("-"), 2), oC = lC[0], aC = lC[1], PC = cC(DC.split("-"), 2), AC = PC[0], KC = PC[1], LC = oC.split("."), vC = AC.split("."), bC = 0; bC < Math.max(LC.length, vC.length); bC++) {
            var hC = LC[bC] || "0",
              kC = vC[bC] || "0",
              QC = parseInt(hC, 10),
              rC = parseInt(kC, 10);
            if (QC !== rC) return QC > rC
          }
          for (var yC = 0; yC < Math.max(LC.length, vC.length); yC++) {
            var iC = LC[yC] || "0",
              XC = vC[yC] || "0";
            if (iC !== XC && iC.length !== XC.length) return iC.length < XC.length
          }
          return !(aC && !KC)
        }(rC, "7.0.0"),
        SC = LC(LC(LC(LC(LC(LC({
          "fa-beat": DC,
          "fa-fade": lC,
          "fa-beat-fade": oC,
          "fa-bounce": aC,
          "fa-shake": PC,
          "fa-flash": AC,
          "fa-spin": KC,
          "fa-spin-reverse": bC,
          "fa-spin-pulse": vC,
          "fa-pulse": hC,
          "fa-fw": kC,
          "fa-inverse": QC,
          "fa-border": yC,
          "fa-li": iC,
          "fa-flip": !0 === XC,
          "fa-flip-horizontal": "horizontal" === XC || "both" === XC,
          "fa-flip-vertical": "vertical" === XC || "both" === XC
        }, "fa-".concat(RC), "undefined" !== typeof RC && null !== RC), "fa-rotate-".concat(EC), "undefined" !== typeof EC && null !== EC && 0 !== EC), "fa-pull-".concat(xC), "undefined" !== typeof xC && null !== xC), "fa-swap-opacity", nC), "fa-rotate-by", jC && wC), "fa-width-auto", jC && uC);
      return Object.keys(SC).map((function(CC) {
        return SC[CC] ? CC : null
      })).filter((function(CC) {
        return CC
      }))
    }

    function XC(CC) {
      return DC = CC, (DC -= 0) === DC ? CC : (CC = CC.replace(/[\-_\s]+(.)?/g, (function(CC, DC) {
        return DC ? DC.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + CC.substr(1);
      var DC
    }
    var RC = ["style"];
    var EC = !1;
    try {
      EC = !0
    } catch (SC) {}

    function xC(CC) {
      return CC && "object" === kC(CC) && CC.prefix && CC.iconName && CC.icon ? CC : oC.parse.icon ? oC.parse.icon(CC) : null === CC ? null : CC && "object" === kC(CC) && CC.prefix && CC.iconName ? CC : Array.isArray(CC) && 2 === CC.length ? {
        prefix: CC[0],
        iconName: CC[1]
      } : "string" === typeof CC ? {
        prefix: "fas",
        iconName: CC
      } : void 0
    }

    function nC(CC, DC) {
      return Array.isArray(DC) && DC.length > 0 || !Array.isArray(DC) && DC ? LC({}, CC, DC) : {}
    }
    var wC = {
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
      uC = AC.forwardRef((function(CC, DC) {
        var lC = bC(bC({}, wC), CC),
          aC = lC.icon,
          PC = lC.mask,
          AC = lC.symbol,
          KC = lC.className,
          LC = lC.title,
          vC = lC.titleId,
          cC = lC.maskId,
          kC = xC(aC),
          QC = nC("classes", [].concat(hC(iC(lC)), hC((KC || "").split(" ")))),
          rC = nC("transform", "string" === typeof lC.transform ? oC.parse.transform(lC.transform) : lC.transform),
          yC = nC("mask", xC(PC)),
          XC = (0, oC.icon)(kC, bC(bC(bC(bC({}, QC), rC), yC), {}, {
            symbol: AC,
            title: LC,
            titleId: vC,
            maskId: cC
          }));
        if (!XC) return function() {
          var CC;
          !EC && console && "function" === typeof console.error && (CC = console).error.apply(CC, arguments)
        }("Could not find icon", kC), null;
        var RC = XC.abstract,
          uC = {
            ref: DC
          };
        return Object.keys(lC).forEach((function(CC) {
          wC.hasOwnProperty(CC) || (uC[CC] = lC[CC])
        })), jC(RC[0], uC)
      }));
    uC.displayName = "FontAwesomeIcon", uC.propTypes = {
      beat: PC().bool,
      border: PC().bool,
      beatFade: PC().bool,
      bounce: PC().bool,
      className: PC().string,
      fade: PC().bool,
      flash: PC().bool,
      mask: PC().oneOfType([PC().object, PC().array, PC().string]),
      maskId: PC().string,
      fixedWidth: PC().bool,
      inverse: PC().bool,
      flip: PC().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: PC().oneOfType([PC().object, PC().array, PC().string]),
      listItem: PC().bool,
      pull: PC().oneOf(["right", "left"]),
      pulse: PC().bool,
      rotation: PC().oneOf([0, 90, 180, 270]),
      rotateBy: PC().bool,
      shake: PC().bool,
      size: PC().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: PC().bool,
      spinPulse: PC().bool,
      spinReverse: PC().bool,
      symbol: PC().oneOfType([PC().bool, PC().string]),
      title: PC().string,
      titleId: PC().string,
      transform: PC().oneOfType([PC().string, PC().object]),
      swapOpacity: PC().bool,
      widthAuto: PC().bool
    };
    var jC = function CC(DC, lC) {
      var oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof lC) return lC;
      var aC = (lC.children || []).map((function(lC) {
          return CC(DC, lC)
        })),
        PC = Object.keys(lC.attributes || {}).reduce((function(CC, DC) {
          var oC = lC.attributes[DC];
          switch (DC) {
            case "class":
              CC.attrs.className = oC, delete lC.attributes.class;
              break;
            case "style":
              CC.attrs.style = oC.split(";").map((function(CC) {
                return CC.trim()
              })).filter((function(CC) {
                return CC
              })).reduce((function(CC, DC) {
                var lC, oC = DC.indexOf(":"),
                  aC = XC(DC.slice(0, oC)),
                  PC = DC.slice(oC + 1).trim();
                return aC.startsWith("webkit") ? CC[(lC = aC, lC.charAt(0).toUpperCase() + lC.slice(1))] = PC : CC[aC] = PC, CC
              }), {});
              break;
            default:
              0 === DC.indexOf("aria-") || 0 === DC.indexOf("data-") ? CC.attrs[DC.toLowerCase()] = oC : CC.attrs[XC(DC)] = oC
          }
          return CC
        }), {
          attrs: {}
        }),
        AC = oC.style,
        KC = void 0 === AC ? {} : AC,
        LC = function(CC, DC) {
          if (null == CC) return {};
          var lC, oC, aC = function(CC, DC) {
            if (null == CC) return {};
            var lC = {};
            for (var oC in CC)
              if ({}.hasOwnProperty.call(CC, oC)) {
                if (-1 !== DC.indexOf(oC)) continue;
                lC[oC] = CC[oC]
              } return lC
          }(CC, DC);
          if (Object.getOwnPropertySymbols) {
            var PC = Object.getOwnPropertySymbols(CC);
            for (oC = 0; oC < PC.length; oC++) lC = PC[oC], -1 === DC.indexOf(lC) && {}.propertyIsEnumerable.call(CC, lC) && (aC[lC] = CC[lC])
          }
          return aC
        }(oC, RC);
      return PC.attrs.style = bC(bC({}, PC.attrs.style), KC), DC.apply(void 0, [lC.tag, bC(bC({}, PC.attrs), LC)].concat(hC(aC)))
    }.bind(null, AC.createElement)
  },
  6131: (CC, DC, lC) => {
    var oC = lC(6135);

    function aC() {}

    function PC() {}
    PC.resetWarningCache = aC, CC.exports = function() {
      function CC(CC, DC, lC, aC, PC, AC) {
        if (AC !== oC) {
          var KC = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KC.name = "Invariant Violation", KC
        }
      }

      function DC() {
        return CC
      }
      CC.isRequired = CC;
      var lC = {
        array: CC,
        bigint: CC,
        bool: CC,
        func: CC,
        number: CC,
        object: CC,
        string: CC,
        symbol: CC,
        any: CC,
        arrayOf: DC,
        element: CC,
        elementType: CC,
        instanceOf: DC,
        node: CC,
        objectOf: DC,
        oneOf: DC,
        oneOfType: DC,
        shape: DC,
        exact: DC,
        checkPropTypes: PC,
        resetWarningCache: aC
      };
      return lC.PropTypes = lC, lC
    }
  },
  6128: (CC, DC, lC) => {
    CC.exports = lC(6131)()
  },
  6135: CC => {
    CC.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8010: (CC, DC, lC) => {
    function oC(CC, DC) {
      (null == DC || DC > CC.length) && (DC = CC.length);
      for (var lC = 0, oC = Array(DC); lC < DC; lC++) oC[lC] = CC[lC];
      return oC
    }

    function aC(CC, DC) {
      for (var lC = 0; lC < DC.length; lC++) {
        var oC = DC[lC];
        oC.enumerable = oC.enumerable || !1, oC.configurable = !0, "value" in oC && (oC.writable = !0), Object.defineProperty(CC, cC(oC.key), oC)
      }
    }

    function PC(CC, DC) {
      var lC = "undefined" != typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
      if (!lC) {
        if (Array.isArray(CC) || (lC = kC(CC)) || DC && CC && "number" == typeof CC.length) {
          lC && (CC = lC);
          var oC = 0,
            aC = function() {};
          return {
            s: aC,
            n: function() {
              return oC >= CC.length ? {
                done: !0
              } : {
                done: !1,
                value: CC[oC++]
              }
            },
            e: function(CC) {
              throw CC
            },
            f: aC
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var PC, AC = !0,
        KC = !1;
      return {
        s: function() {
          lC = lC.call(CC)
        },
        n: function() {
          var CC = lC.next();
          return AC = CC.done, CC
        },
        e: function(CC) {
          KC = !0, PC = CC
        },
        f: function() {
          try {
            AC || null == lC.return || lC.return()
          } finally {
            if (KC) throw PC
          }
        }
      }
    }

    function AC(CC, DC, lC) {
      return (DC = cC(DC)) in CC ? Object.defineProperty(CC, DC, {
        value: lC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[DC] = lC, CC
    }

    function KC(CC, DC) {
      var lC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var oC = Object.getOwnPropertySymbols(CC);
        DC && (oC = oC.filter((function(DC) {
          return Object.getOwnPropertyDescriptor(CC, DC).enumerable
        }))), lC.push.apply(lC, oC)
      }
      return lC
    }

    function LC(CC) {
      for (var DC = 1; DC < arguments.length; DC++) {
        var lC = null != arguments[DC] ? arguments[DC] : {};
        DC % 2 ? KC(Object(lC), !0).forEach((function(DC) {
          AC(CC, DC, lC[DC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : KC(Object(lC)).forEach((function(DC) {
          Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
        }))
      }
      return CC
    }

    function vC(CC, DC) {
      return function(CC) {
        if (Array.isArray(CC)) return CC
      }(CC) || function(CC, DC) {
        var lC = null == CC ? null : "undefined" != typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
        if (null != lC) {
          var oC, aC, PC, AC, KC = [],
            LC = !0,
            vC = !1;
          try {
            if (PC = (lC = lC.call(CC)).next, 0 === DC) {
              if (Object(lC) !== lC) return;
              LC = !1
            } else
              for (; !(LC = (oC = PC.call(lC)).done) && (KC.push(oC.value), KC.length !== DC); LC = !0);
          } catch (CC) {
            vC = !0, aC = CC
          } finally {
            try {
              if (!LC && null != lC.return && (AC = lC.return(), Object(AC) !== AC)) return
            } finally {
              if (vC) throw aC
            }
          }
          return KC
        }
      }(CC, DC) || kC(CC, DC) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bC(CC) {
      return function(CC) {
        if (Array.isArray(CC)) return oC(CC)
      }(CC) || function(CC) {
        if ("undefined" != typeof Symbol && null != CC[Symbol.iterator] || null != CC["@@iterator"]) return Array.from(CC)
      }(CC) || kC(CC) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cC(CC) {
      var DC = function(CC, DC) {
        if ("object" != typeof CC || !CC) return CC;
        var lC = CC[Symbol.toPrimitive];
        if (void 0 !== lC) {
          var oC = lC.call(CC, DC || "default");
          if ("object" != typeof oC) return oC;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === DC ? String : Number)(CC)
      }(CC, "string");
      return "symbol" == typeof DC ? DC : DC + ""
    }

    function hC(CC) {
      return hC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, hC(CC)
    }

    function kC(CC, DC) {
      if (CC) {
        if ("string" == typeof CC) return oC(CC, DC);
        var lC = {}.toString.call(CC).slice(8, -1);
        return "Object" === lC && CC.constructor && (lC = CC.constructor.name), "Map" === lC || "Set" === lC ? Array.from(CC) : "Arguments" === lC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(lC) ? oC(CC, DC) : void 0
      }
    }
    lC.r(DC), lC.d(DC, {
      api: () => zl,
      config: () => aa,
      counter: () => ka,
      dom: () => Aa,
      findIconDefinition: () => La,
      icon: () => ba,
      layer: () => ca,
      library: () => Pa,
      noAuto: () => oa,
      parse: () => Ka,
      text: () => ha,
      toHtml: () => va
    });
    var QC = function() {},
      rC = {},
      yC = {},
      iC = null,
      XC = {
        mark: QC,
        measure: QC
      };
    try {
      "undefined" !== typeof window && (rC = window), "undefined" !== typeof document && (yC = document), "undefined" !== typeof MutationObserver && (iC = MutationObserver), "undefined" !== typeof performance && (XC = performance)
    } catch (HC) {}
    var RC, EC, xC = (rC.navigator || {}).userAgent,
      nC = void 0 === xC ? "" : xC,
      wC = rC,
      uC = yC,
      jC = iC,
      SC = XC,
      BC = (wC.document, !!uC.documentElement && !!uC.head && "function" === typeof uC.addEventListener && "function" === typeof uC.createElement),
      sC = ~nC.indexOf("MSIE") || ~nC.indexOf("Trident/"),
      ZC = {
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
      UC = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      TC = "classic",
      dC = "duotone",
      MC = "sharp",
      IC = "sharp-duotone",
      eC = "chisel",
      qC = "etch",
      tC = "graphite",
      FC = "jelly",
      JC = "jelly-duo",
      OC = "jelly-fill",
      VC = "notdog",
      HC = "notdog-duo",
      WC = "slab",
      mC = "slab-press",
      fC = "thumbprint",
      GC = "utility",
      gC = "utility-duo",
      zC = "utility-fill",
      YC = "whiteboard",
      NC = [TC, dC, MC, IC, eC, qC, tC, FC, JC, OC, VC, HC, WC, mC, fC, GC, gC, zC, YC],
      pC = (AC(AC(AC(AC(AC(AC(AC(AC(AC(AC(RC = {}, TC, "Classic"), dC, "Duotone"), MC, "Sharp"), IC, "Sharp Duotone"), eC, "Chisel"), qC, "Etch"), tC, "Graphite"), FC, "Jelly"), JC, "Jelly Duo"), OC, "Jelly Fill"), AC(AC(AC(AC(AC(AC(AC(AC(AC(RC, VC, "Notdog"), HC, "Notdog Duo"), WC, "Slab"), mC, "Slab Press"), fC, "Thumbprint"), GC, "Utility"), gC, "Utility Duo"), zC, "Utility Fill"), YC, "Whiteboard"), new Map([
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
      CD = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      DD = {
        fak: "kit",
        "fa-kit": "kit"
      },
      lD = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      oD = (AC(AC({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      aD = {
        "kit-duotone": "fakd"
      },
      PD = "duotone-group",
      AD = "swap-opacity",
      KD = "primary",
      LD = "secondary",
      vD = (AC(AC(AC(AC(AC(AC(AC(AC(AC(AC(EC = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), AC(AC(AC(AC(AC(AC(AC(AC(AC(EC, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), AC(AC({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      bD = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      cD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      hD = cD.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      kD = [].concat(bC(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", PD, AD, KD, LD]).concat(cD.map((function(CC) {
        return "".concat(CC, "x")
      }))).concat(hD.map((function(CC) {
        return "w-".concat(CC)
      }))),
      QD = "___FONT_AWESOME___",
      rD = "svg-inline--fa",
      yD = "data-fa-i2svg",
      iD = "data-fa-pseudo-element",
      XD = "data-prefix",
      RD = "data-icon",
      ED = "fontawesome-i2svg",
      xD = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      nD = ["::before", "::after", ":before", ":after"],
      wD = function() {
        try {
          return !0
        } catch (CC) {
          return !1
        }
      }();

    function uD(CC) {
      return new Proxy(CC, {
        get: function(CC, DC) {
          return DC in CC ? CC[DC] : CC[TC]
        }
      })
    }
    var jD = LC({}, ZC);
    jD[TC] = LC(LC(LC(LC({}, {
      "fa-duotone": "duotone"
    }), ZC[TC]), DD), lD);
    var SD = uD(jD),
      BD = LC({}, {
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
    BD[TC] = LC(LC(LC(LC({}, {
      duotone: "fad"
    }), BD[TC]), oD), aD);
    var sD = uD(BD),
      ZD = LC({}, vD);
    ZD[TC] = LC(LC({}, ZD[TC]), {
      fak: "fa-kit"
    });
    var UD = uD(ZD),
      TD = LC({}, {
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
    TD[TC] = LC(LC({}, TD[TC]), {
      "fa-kit": "fak"
    });
    uD(TD);
    var dD = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      MD = "fa-layers-text",
      ID = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      eD = (uD(LC({}, {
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
      qD = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      tD = [].concat(bC(["kit"]), bC(kD)),
      FD = wC.FontAwesomeConfig || {};
    if (uC && "function" === typeof uC.querySelector) {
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
      ].forEach((function(CC) {
        var DC = vC(CC, 2),
          lC = DC[0],
          oC = DC[1],
          aC = function(CC) {
            return "" === CC || "false" !== CC && ("true" === CC || CC)
          }(function(CC) {
            var DC = uC.querySelector("script[" + CC + "]");
            if (DC) return DC.getAttribute(CC)
          }(lC));
        void 0 !== aC && null !== aC && (FD[oC] = aC)
      }))
    }
    var JD = {
      styleDefault: "solid",
      familyDefault: TC,
      cssPrefix: "fa",
      replacementClass: rD,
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
    FD.familyPrefix && (FD.cssPrefix = FD.familyPrefix);
    var OD = LC(LC({}, JD), FD);
    OD.autoReplaceSvg || (OD.observeMutations = !1);
    var VD = {};
    Object.keys(JD).forEach((function(CC) {
      Object.defineProperty(VD, CC, {
        enumerable: !0,
        set: function(DC) {
          OD[CC] = DC, HD.forEach((function(CC) {
            return CC(VD)
          }))
        },
        get: function() {
          return OD[CC]
        }
      })
    })), Object.defineProperty(VD, "familyPrefix", {
      enumerable: !0,
      set: function(CC) {
        OD.cssPrefix = CC, HD.forEach((function(CC) {
          return CC(VD)
        }))
      },
      get: function() {
        return OD.cssPrefix
      }
    }), wC.FontAwesomeConfig = VD;
    var HD = [];
    var WD = 16,
      mD = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function fD() {
      for (var CC = 12, DC = ""; CC-- > 0;) DC += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return DC
    }

    function GD(CC) {
      for (var DC = [], lC = (CC || []).length >>> 0; lC--;) DC[lC] = CC[lC];
      return DC
    }

    function gD(CC) {
      return CC.classList ? GD(CC.classList) : (CC.getAttribute("class") || "").split(" ").filter((function(CC) {
        return CC
      }))
    }

    function zD(CC) {
      return "".concat(CC).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function YD(CC) {
      return Object.keys(CC || {}).reduce((function(DC, lC) {
        return DC + "".concat(lC, ": ").concat(CC[lC].trim(), ";")
      }), "")
    }

    function ND(CC) {
      return CC.size !== mD.size || CC.x !== mD.x || CC.y !== mD.y || CC.rotate !== mD.rotate || CC.flipX || CC.flipY
    }

    function pD() {
      var CC = "fa",
        DC = rD,
        lC = VD.cssPrefix,
        oC = VD.replacementClass,
        aC = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (lC !== CC || oC !== DC) {
        var PC = new RegExp("\\.".concat(CC, "\\-"), "g"),
          AC = new RegExp("\\--".concat(CC, "\\-"), "g"),
          KC = new RegExp("\\.".concat(DC), "g");
        aC = aC.replace(PC, ".".concat(lC, "-")).replace(AC, "--".concat(lC, "-")).replace(KC, ".".concat(oC))
      }
      return aC
    }
    var Cl = !1;

    function Dl() {
      VD.autoAddCss && !Cl && (! function(CC) {
        if (CC && BC) {
          var DC = uC.createElement("style");
          DC.setAttribute("type", "text/css"), DC.innerHTML = CC;
          for (var lC = uC.head.childNodes, oC = null, aC = lC.length - 1; aC > -1; aC--) {
            var PC = lC[aC],
              AC = (PC.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(AC) > -1 && (oC = PC)
          }
          uC.head.insertBefore(DC, oC)
        }
      }(pD()), Cl = !0)
    }
    var ll = {
        mixout: function() {
          return {
            dom: {
              css: pD,
              insertCss: Dl
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Dl()
            },
            beforeI2svg: function() {
              Dl()
            }
          }
        }
      },
      ol = wC || {};
    ol[QD] || (ol[QD] = {}), ol[QD].styles || (ol[QD].styles = {}), ol[QD].hooks || (ol[QD].hooks = {}), ol[QD].shims || (ol[QD].shims = []);
    var al = ol[QD],
      Pl = [],
      Al = function() {
        uC.removeEventListener("DOMContentLoaded", Al), Kl = 1, Pl.map((function(CC) {
          return CC()
        }))
      },
      Kl = !1;

    function Ll(CC) {
      var DC = CC.tag,
        lC = CC.attributes,
        oC = void 0 === lC ? {} : lC,
        aC = CC.children,
        PC = void 0 === aC ? [] : aC;
      return "string" === typeof CC ? zD(CC) : "<".concat(DC, " ").concat(function(CC) {
        return Object.keys(CC || {}).reduce((function(DC, lC) {
          return DC + "".concat(lC, '="').concat(zD(CC[lC]), '" ')
        }), "").trim()
      }(oC), ">").concat(PC.map(Ll).join(""), "</").concat(DC, ">")
    }

    function vl(CC, DC, lC) {
      if (CC && CC[DC] && CC[DC][lC]) return {
        prefix: DC,
        iconName: lC,
        icon: CC[DC][lC]
      }
    }
    BC && ((Kl = (uC.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(uC.readyState)) || uC.addEventListener("DOMContentLoaded", Al));
    var bl = function(CC, DC, lC, oC) {
      var aC, PC, AC, KC = Object.keys(CC),
        LC = KC.length,
        vC = void 0 !== oC ? function(CC, DC) {
          return function(lC, oC, aC, PC) {
            return CC.call(DC, lC, oC, aC, PC)
          }
        }(DC, oC) : DC;
      for (void 0 === lC ? (aC = 1, AC = CC[KC[0]]) : (aC = 0, AC = lC); aC < LC; aC++) AC = vC(AC, CC[PC = KC[aC]], PC, CC);
      return AC
    };

    function cl(CC) {
      return 1 !== bC(CC).length ? null : CC.codePointAt(0).toString(16)
    }

    function hl(CC) {
      return Object.keys(CC).reduce((function(DC, lC) {
        var oC = CC[lC];
        return !!oC.icon ? DC[oC.iconName] = oC.icon : DC[lC] = oC, DC
      }), {})
    }

    function kl(CC, DC) {
      var lC = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        oC = void 0 !== lC && lC,
        aC = hl(DC);
      "function" !== typeof al.hooks.addPack || oC ? al.styles[CC] = LC(LC({}, al.styles[CC] || {}), aC) : al.hooks.addPack(CC, hl(DC)), "fas" === CC && kl("fa", DC)
    }
    var Ql = al.styles,
      rl = al.shims,
      yl = Object.keys(UD),
      il = yl.reduce((function(CC, DC) {
        return CC[DC] = Object.keys(UD[DC]), CC
      }), {}),
      Xl = null,
      Rl = {},
      El = {},
      xl = {},
      nl = {},
      wl = {};

    function ul(CC, DC) {
      var lC, oC = DC.split("-"),
        aC = oC[0],
        PC = oC.slice(1).join("-");
      return aC !== CC || "" === PC || (lC = PC, ~tD.indexOf(lC)) ? null : PC
    }
    var jl, Sl = function() {
      var CC = function(CC) {
        return bl(Ql, (function(DC, lC, oC) {
          return DC[oC] = bl(lC, CC, {}), DC
        }), {})
      };
      Rl = CC((function(CC, DC, lC) {
        (DC[3] && (CC[DC[3]] = lC), DC[2]) && DC[2].filter((function(CC) {
          return "number" === typeof CC
        })).forEach((function(DC) {
          CC[DC.toString(16)] = lC
        }));
        return CC
      })), El = CC((function(CC, DC, lC) {
        (CC[lC] = lC, DC[2]) && DC[2].filter((function(CC) {
          return "string" === typeof CC
        })).forEach((function(DC) {
          CC[DC] = lC
        }));
        return CC
      })), wl = CC((function(CC, DC, lC) {
        var oC = DC[2];
        return CC[lC] = lC, oC.forEach((function(DC) {
          CC[DC] = lC
        })), CC
      }));
      var DC = "far" in Ql || VD.autoFetchSvg,
        lC = bl(rl, (function(CC, lC) {
          var oC = lC[0],
            aC = lC[1],
            PC = lC[2];
          return "far" !== aC || DC || (aC = "fas"), "string" === typeof oC && (CC.names[oC] = {
            prefix: aC,
            iconName: PC
          }), "number" === typeof oC && (CC.unicodes[oC.toString(16)] = {
            prefix: aC,
            iconName: PC
          }), CC
        }), {
          names: {},
          unicodes: {}
        });
      xl = lC.names, nl = lC.unicodes, Xl = Tl(VD.styleDefault, {
        family: VD.familyDefault
      })
    };

    function Bl(CC, DC) {
      return (Rl[CC] || {})[DC]
    }

    function sl(CC, DC) {
      return (wl[CC] || {})[DC]
    }

    function Zl(CC) {
      return xl[CC] || {
        prefix: null,
        iconName: null
      }
    }

    function Ul() {
      return Xl
    }
    jl = function(CC) {
      Xl = Tl(CC.styleDefault, {
        family: VD.familyDefault
      })
    }, HD.push(jl), Sl();

    function Tl(CC) {
      var DC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        lC = void 0 === DC ? TC : DC,
        oC = SD[lC][CC];
      if (lC === dC && !CC) return "fad";
      var aC = sD[lC][CC] || sD[lC][oC],
        PC = CC in al.styles ? CC : null;
      return aC || PC || null
    }

    function dl(CC) {
      return CC.sort().filter((function(CC, DC, lC) {
        return lC.indexOf(CC) === DC
      }))
    }
    var Ml = bD.concat(CD);

    function Il(CC) {
      var DC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        lC = void 0 !== DC && DC,
        oC = null,
        aC = dl(CC.filter((function(CC) {
          return Ml.includes(CC)
        }))),
        PC = dl(CC.filter((function(CC) {
          return !Ml.includes(CC)
        }))),
        AC = vC(aC.filter((function(CC) {
          return oC = CC, !UC.includes(CC)
        })), 1)[0],
        KC = void 0 === AC ? null : AC,
        bC = function(CC) {
          var DC = TC,
            lC = yl.reduce((function(CC, DC) {
              return CC[DC] = "".concat(VD.cssPrefix, "-").concat(DC), CC
            }), {});
          return NC.forEach((function(oC) {
            (CC.includes(lC[oC]) || CC.some((function(CC) {
              return il[oC].includes(CC)
            }))) && (DC = oC)
          })), DC
        }(aC),
        cC = LC(LC({}, function(CC) {
          var DC = [],
            lC = null;
          return CC.forEach((function(CC) {
            var oC = ul(VD.cssPrefix, CC);
            oC ? lC = oC : CC && DC.push(CC)
          })), {
            iconName: lC,
            rest: DC
          }
        }(PC)), {}, {
          prefix: Tl(KC, {
            family: bC
          })
        });
      return LC(LC(LC({}, cC), function(CC) {
        var DC = CC.values,
          lC = CC.family,
          oC = CC.canonical,
          aC = CC.givenPrefix,
          PC = void 0 === aC ? "" : aC,
          AC = CC.styles,
          KC = void 0 === AC ? {} : AC,
          LC = CC.config,
          vC = void 0 === LC ? {} : LC,
          bC = lC === dC,
          cC = DC.includes("fa-duotone") || DC.includes("fad"),
          hC = "duotone" === vC.familyDefault,
          kC = "fad" === oC.prefix || "fa-duotone" === oC.prefix;
        !bC && (cC || hC || kC) && (oC.prefix = "fad");
        (DC.includes("fa-brands") || DC.includes("fab")) && (oC.prefix = "fab");
        if (!oC.prefix && el.includes(lC)) {
          if (Object.keys(KC).find((function(CC) {
              return ql.includes(CC)
            })) || vC.autoFetchSvg) {
            var QC = pC.get(lC).defaultShortPrefixId;
            oC.prefix = QC, oC.iconName = sl(oC.prefix, oC.iconName) || oC.iconName
          }
        }
        "fa" !== oC.prefix && "fa" !== PC || (oC.prefix = Ul() || "fas");
        return oC
      }({
        values: CC,
        family: bC,
        styles: Ql,
        config: VD,
        canonical: cC,
        givenPrefix: oC
      })), function(CC, DC, lC) {
        var oC = lC.prefix,
          aC = lC.iconName;
        if (CC || !oC || !aC) return {
          prefix: oC,
          iconName: aC
        };
        var PC = "fa" === DC ? Zl(aC) : {},
          AC = sl(oC, aC);
        aC = PC.iconName || AC || aC, "far" !== (oC = PC.prefix || oC) || Ql.far || !Ql.fas || VD.autoFetchSvg || (oC = "fas");
        return {
          prefix: oC,
          iconName: aC
        }
      }(lC, oC, cC))
    }
    var el = NC.filter((function(CC) {
        return CC !== TC || CC !== dC
      })),
      ql = Object.keys(vD).filter((function(CC) {
        return CC !== TC
      })).map((function(CC) {
        return Object.keys(vD[CC])
      })).flat();
    var tl = function() {
        return function(CC, DC, lC) {
          return DC && aC(CC.prototype, DC), lC && aC(CC, lC), Object.defineProperty(CC, "prototype", {
            writable: !1
          }), CC
        }((function CC() {
          ! function(CC, DC) {
            if (!(CC instanceof DC)) throw new TypeError("Cannot call a class as a function")
          }(this, CC), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var CC = this, DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
            var aC = lC.reduce(this._pullDefinitions, {});
            Object.keys(aC).forEach((function(DC) {
              CC.definitions[DC] = LC(LC({}, CC.definitions[DC] || {}), aC[DC]), kl(DC, aC[DC]);
              var lC = UD[TC][DC];
              lC && kl(lC, aC[DC]), Sl()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(CC, DC) {
            var lC = DC.prefix && DC.iconName && DC.icon ? {
              0: DC
            } : DC;
            return Object.keys(lC).map((function(DC) {
              var oC = lC[DC],
                aC = oC.prefix,
                PC = oC.iconName,
                AC = oC.icon,
                KC = AC[2];
              CC[aC] || (CC[aC] = {}), KC.length > 0 && KC.forEach((function(DC) {
                "string" === typeof DC && (CC[aC][DC] = AC)
              })), CC[aC][PC] = AC
            })), CC
          }
        }])
      }(),
      Fl = [],
      Jl = {},
      Ol = {},
      Vl = Object.keys(Ol);

    function Hl(CC, DC) {
      for (var lC = arguments.length, oC = new Array(lC > 2 ? lC - 2 : 0), aC = 2; aC < lC; aC++) oC[aC - 2] = arguments[aC];
      return (Jl[CC] || []).forEach((function(CC) {
        DC = CC.apply(null, [DC].concat(oC))
      })), DC
    }

    function Wl(CC) {
      for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
      (Jl[CC] || []).forEach((function(CC) {
        CC.apply(null, lC)
      }))
    }

    function ml() {
      var CC = arguments[0],
        DC = Array.prototype.slice.call(arguments, 1);
      return Ol[CC] ? Ol[CC].apply(null, DC) : void 0
    }

    function fl(CC) {
      "fa" === CC.prefix && (CC.prefix = "fas");
      var DC = CC.iconName,
        lC = CC.prefix || Ul();
      if (DC) return DC = sl(lC, DC) || DC, vl(Gl.definitions, lC, DC) || vl(al.styles, lC, DC)
    }
    var Gl = new tl,
      gl = {
        i2svg: function() {
          var CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return BC ? (Wl("beforeI2svg", CC), ml("pseudoElements2svg", CC), ml("i2svg", CC)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var CC, DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            lC = DC.autoReplaceSvgRoot;
          !1 === VD.autoReplaceSvg && (VD.autoReplaceSvg = !0), VD.observeMutations = !0, CC = function() {
            Yl({
              autoReplaceSvgRoot: lC
            }), Wl("watch", DC)
          }, BC && (Kl ? setTimeout(CC, 0) : Pl.push(CC))
        }
      },
      zl = {
        noAuto: function() {
          VD.autoReplaceSvg = !1, VD.observeMutations = !1, Wl("noAuto")
        },
        config: VD,
        dom: gl,
        parse: {
          icon: function(CC) {
            if (null === CC) return null;
            if ("object" === hC(CC) && CC.prefix && CC.iconName) return {
              prefix: CC.prefix,
              iconName: sl(CC.prefix, CC.iconName) || CC.iconName
            };
            if (Array.isArray(CC) && 2 === CC.length) {
              var DC = 0 === CC[1].indexOf("fa-") ? CC[1].slice(3) : CC[1],
                lC = Tl(CC[0]);
              return {
                prefix: lC,
                iconName: sl(lC, DC) || DC
              }
            }
            if ("string" === typeof CC && (CC.indexOf("".concat(VD.cssPrefix, "-")) > -1 || CC.match(dD))) {
              var oC = Il(CC.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: oC.prefix || Ul(),
                iconName: sl(oC.prefix, oC.iconName) || oC.iconName
              }
            }
            if ("string" === typeof CC) {
              var aC = Ul();
              return {
                prefix: aC,
                iconName: sl(aC, CC) || CC
              }
            }
          }
        },
        library: Gl,
        findIconDefinition: fl,
        toHtml: Ll
      },
      Yl = function() {
        var CC = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          DC = void 0 === CC ? uC : CC;
        (Object.keys(al.styles).length > 0 || VD.autoFetchSvg) && BC && VD.autoReplaceSvg && zl.dom.i2svg({
          node: DC
        })
      };

    function Nl(CC, DC) {
      return Object.defineProperty(CC, "abstract", {
        get: DC
      }), Object.defineProperty(CC, "html", {
        get: function() {
          return CC.abstract.map((function(CC) {
            return Ll(CC)
          }))
        }
      }), Object.defineProperty(CC, "node", {
        get: function() {
          if (BC) {
            var DC = uC.createElement("div");
            return DC.innerHTML = CC.html, DC.children
          }
        }
      }), CC
    }

    function pl(CC) {
      var DC = CC.icons,
        lC = DC.main,
        oC = DC.mask,
        aC = CC.prefix,
        PC = CC.iconName,
        AC = CC.transform,
        KC = CC.symbol,
        vC = CC.maskId,
        bC = CC.extra,
        cC = CC.watchable,
        hC = void 0 !== cC && cC,
        kC = oC.found ? oC : lC,
        QC = kC.width,
        rC = kC.height,
        yC = [VD.replacementClass, PC ? "".concat(VD.cssPrefix, "-").concat(PC) : ""].filter((function(CC) {
          return -1 === bC.classes.indexOf(CC)
        })).filter((function(CC) {
          return "" !== CC || !!CC
        })).concat(bC.classes).join(" "),
        iC = {
          children: [],
          attributes: LC(LC({}, bC.attributes), {}, {
            "data-prefix": aC,
            "data-icon": PC,
            class: yC,
            role: bC.attributes.role || "img",
            viewBox: "0 0 ".concat(QC, " ").concat(rC)
          })
        };
      (function(CC) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(DC) {
          return DC in CC
        }))
      })(bC.attributes) || bC.attributes["aria-hidden"] || (iC.attributes["aria-hidden"] = "true"), hC && (iC.attributes[yD] = "");
      var XC = LC(LC({}, iC), {}, {
          prefix: aC,
          iconName: PC,
          main: lC,
          mask: oC,
          maskId: vC,
          transform: AC,
          symbol: KC,
          styles: LC({}, bC.styles)
        }),
        RC = oC.found && lC.found ? ml("generateAbstractMask", XC) || {
          children: [],
          attributes: {}
        } : ml("generateAbstractIcon", XC) || {
          children: [],
          attributes: {}
        },
        EC = RC.children,
        xC = RC.attributes;
      return XC.children = EC, XC.attributes = xC, KC ? function(CC) {
        var DC = CC.prefix,
          lC = CC.iconName,
          oC = CC.children,
          aC = CC.attributes,
          PC = CC.symbol,
          AC = !0 === PC ? "".concat(DC, "-").concat(VD.cssPrefix, "-").concat(lC) : PC;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: LC(LC({}, aC), {}, {
              id: AC
            }),
            children: oC
          }]
        }]
      }(XC) : function(CC) {
        var DC = CC.children,
          lC = CC.main,
          oC = CC.mask,
          aC = CC.attributes,
          PC = CC.styles,
          AC = CC.transform;
        if (ND(AC) && lC.found && !oC.found) {
          var KC = {
            x: lC.width / lC.height / 2,
            y: .5
          };
          aC.style = YD(LC(LC({}, PC), {}, {
            "transform-origin": "".concat(KC.x + AC.x / 16, "em ").concat(KC.y + AC.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: aC,
          children: DC
        }]
      }(XC)
    }

    function Co(CC) {
      var DC = CC.content,
        lC = CC.width,
        oC = CC.height,
        aC = CC.transform,
        PC = CC.extra,
        AC = CC.watchable,
        KC = void 0 !== AC && AC,
        vC = LC(LC({}, PC.attributes), {}, {
          class: PC.classes.join(" ")
        });
      KC && (vC[yD] = "");
      var bC = LC({}, PC.styles);
      ND(aC) && (bC.transform = function(CC) {
        var DC = CC.transform,
          lC = CC.width,
          oC = void 0 === lC ? 16 : lC,
          aC = CC.height,
          PC = void 0 === aC ? 16 : aC,
          AC = CC.startCentered,
          KC = void 0 !== AC && AC,
          LC = "";
        return LC += KC && sC ? "translate(".concat(DC.x / WD - oC / 2, "em, ").concat(DC.y / WD - PC / 2, "em) ") : KC ? "translate(calc(-50% + ".concat(DC.x / WD, "em), calc(-50% + ").concat(DC.y / WD, "em)) ") : "translate(".concat(DC.x / WD, "em, ").concat(DC.y / WD, "em) "), LC += "scale(".concat(DC.size / WD * (DC.flipX ? -1 : 1), ", ").concat(DC.size / WD * (DC.flipY ? -1 : 1), ") "), LC + "rotate(".concat(DC.rotate, "deg) ")
      }({
        transform: aC,
        startCentered: !0,
        width: lC,
        height: oC
      }), bC["-webkit-transform"] = bC.transform);
      var cC = YD(bC);
      cC.length > 0 && (vC.style = cC);
      var hC = [];
      return hC.push({
        tag: "span",
        attributes: vC,
        children: [DC]
      }), hC
    }
    var Do = al.styles;

    function oo(CC) {
      var DC = CC[0],
        lC = CC[1],
        oC = vC(CC.slice(4), 1)[0];
      return {
        found: !0,
        width: DC,
        height: lC,
        icon: Array.isArray(oC) ? {
          tag: "g",
          attributes: {
            class: "".concat(VD.cssPrefix, "-").concat(qD.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(VD.cssPrefix, "-").concat(qD.SECONDARY),
              fill: "currentColor",
              d: oC[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(VD.cssPrefix, "-").concat(qD.PRIMARY),
              fill: "currentColor",
              d: oC[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: oC
          }
        }
      }
    }
    var ao = {
      found: !1,
      width: 512,
      height: 512
    };

    function Po(CC, DC) {
      var lC = DC;
      return "fa" === DC && null !== VD.styleDefault && (DC = Ul()), new Promise((function(oC, aC) {
        if ("fa" === lC) {
          var PC = Zl(CC) || {};
          CC = PC.iconName || CC, DC = PC.prefix || DC
        }
        if (CC && DC && Do[DC] && Do[DC][CC]) return oC(oo(Do[DC][CC]));
        ! function(CC, DC) {
          wD || VD.showMissingIcons || !CC || console.error('Icon with name "'.concat(CC, '" and prefix "').concat(DC, '" is missing.'))
        }(CC, DC), oC(LC(LC({}, ao), {}, {
          icon: VD.showMissingIcons && CC && ml("missingIconAbstract") || {}
        }))
      }))
    }
    var Ao = function() {},
      Ko = VD.measurePerformance && SC && SC.mark && SC.measure ? SC : {
        mark: Ao,
        measure: Ao
      },
      Lo = 'FA "7.2.0"',
      vo = function(CC) {
        Ko.mark("".concat(Lo, " ").concat(CC, " ends")), Ko.measure("".concat(Lo, " ").concat(CC), "".concat(Lo, " ").concat(CC, " begins"), "".concat(Lo, " ").concat(CC, " ends"))
      },
      bo = function(CC) {
        return Ko.mark("".concat(Lo, " ").concat(CC, " begins")),
          function() {
            return vo(CC)
          }
      },
      co = function() {};

    function ho(CC) {
      return "string" === typeof(CC.getAttribute ? CC.getAttribute(yD) : null)
    }

    function ko(CC) {
      return uC.createElementNS("http://www.w3.org/2000/svg", CC)
    }

    function Qo(CC) {
      return uC.createElement(CC)
    }

    function ro(CC) {
      var DC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        lC = void 0 === DC ? "svg" === CC.tag ? ko : Qo : DC;
      if ("string" === typeof CC) return uC.createTextNode(CC);
      var oC = lC(CC.tag);
      return Object.keys(CC.attributes || []).forEach((function(DC) {
        oC.setAttribute(DC, CC.attributes[DC])
      })), (CC.children || []).forEach((function(CC) {
        oC.appendChild(ro(CC, {
          ceFn: lC
        }))
      })), oC
    }
    var yo = {
      replace: function(CC) {
        var DC = CC[0];
        if (DC.parentNode)
          if (CC[1].forEach((function(CC) {
              DC.parentNode.insertBefore(ro(CC), DC)
            })), null === DC.getAttribute(yD) && VD.keepOriginalSource) {
            var lC = uC.createComment(function(CC) {
              var DC = " ".concat(CC.outerHTML, " ");
              return "".concat(DC, "Font Awesome fontawesome.com ")
            }(DC));
            DC.parentNode.replaceChild(lC, DC)
          } else DC.remove()
      },
      nest: function(CC) {
        var DC = CC[0],
          lC = CC[1];
        if (~gD(DC).indexOf(VD.replacementClass)) return yo.replace(CC);
        var oC = new RegExp("".concat(VD.cssPrefix, "-.*"));
        if (delete lC[0].attributes.id, lC[0].attributes.class) {
          var aC = lC[0].attributes.class.split(" ").reduce((function(CC, DC) {
            return DC === VD.replacementClass || DC.match(oC) ? CC.toSvg.push(DC) : CC.toNode.push(DC), CC
          }), {
            toNode: [],
            toSvg: []
          });
          lC[0].attributes.class = aC.toSvg.join(" "), 0 === aC.toNode.length ? DC.removeAttribute("class") : DC.setAttribute("class", aC.toNode.join(" "))
        }
        var PC = lC.map((function(CC) {
          return Ll(CC)
        })).join("\n");
        DC.setAttribute(yD, ""), DC.innerHTML = PC
      }
    };

    function io(CC) {
      CC()
    }

    function Xo(CC, DC) {
      var lC = "function" === typeof DC ? DC : co;
      if (0 === CC.length) lC();
      else {
        var oC = io;
        "async" === VD.mutateApproach && (oC = wC.requestAnimationFrame || io), oC((function() {
          var DC = !0 === VD.autoReplaceSvg ? yo.replace : yo[VD.autoReplaceSvg] || yo.replace,
            oC = bo("mutate");
          CC.map(DC), oC(), lC()
        }))
      }
    }
    var Ro = !1;

    function Eo() {
      Ro = !0
    }

    function xo() {
      Ro = !1
    }
    var no = null;

    function wo(CC) {
      if (jC && VD.observeMutations) {
        var DC = CC.treeCallback,
          lC = void 0 === DC ? co : DC,
          oC = CC.nodeCallback,
          aC = void 0 === oC ? co : oC,
          PC = CC.pseudoElementsCallback,
          AC = void 0 === PC ? co : PC,
          KC = CC.observeMutationsRoot,
          LC = void 0 === KC ? uC : KC;
        no = new jC((function(CC) {
          if (!Ro) {
            var DC = Ul();
            GD(CC).forEach((function(CC) {
              if ("childList" === CC.type && CC.addedNodes.length > 0 && !ho(CC.addedNodes[0]) && (VD.searchPseudoElements && AC(CC.target), lC(CC.target)), "attributes" === CC.type && CC.target.parentNode && VD.searchPseudoElements && AC([CC.target], !0), "attributes" === CC.type && ho(CC.target) && ~eD.indexOf(CC.attributeName))
                if ("class" === CC.attributeName && function(CC) {
                    var DC = CC.getAttribute ? CC.getAttribute(XD) : null,
                      lC = CC.getAttribute ? CC.getAttribute(RD) : null;
                    return DC && lC
                  }(CC.target)) {
                  var oC = Il(gD(CC.target)),
                    PC = oC.prefix,
                    KC = oC.iconName;
                  CC.target.setAttribute(XD, PC || DC), KC && CC.target.setAttribute(RD, KC)
                } else(LC = CC.target) && LC.classList && LC.classList.contains && LC.classList.contains(VD.replacementClass) && aC(CC.target);
              var LC
            }))
          }
        })), BC && no.observe(LC, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function uo(CC) {
      var DC, lC, oC = CC.getAttribute("data-prefix"),
        aC = CC.getAttribute("data-icon"),
        PC = void 0 !== CC.innerText ? CC.innerText.trim() : "",
        AC = Il(gD(CC));
      return AC.prefix || (AC.prefix = Ul()), oC && aC && (AC.prefix = oC, AC.iconName = aC), AC.iconName && AC.prefix || (AC.prefix && PC.length > 0 && (AC.iconName = (DC = AC.prefix, lC = CC.innerText, (El[DC] || {})[lC] || Bl(AC.prefix, cl(CC.innerText)))), !AC.iconName && VD.autoFetchSvg && CC.firstChild && CC.firstChild.nodeType === Node.TEXT_NODE && (AC.iconName = CC.firstChild.data)), AC
    }

    function jo(CC) {
      var DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        lC = uo(CC),
        oC = lC.iconName,
        aC = lC.prefix,
        PC = lC.rest,
        AC = function(CC) {
          return GD(CC.attributes).reduce((function(CC, DC) {
            return "class" !== CC.name && "style" !== CC.name && (CC[DC.name] = DC.value), CC
          }), {})
        }(CC),
        KC = Hl("parseNodeAttributes", {}, CC),
        vC = DC.styleParser ? function(CC) {
          var DC = CC.getAttribute("style"),
            lC = [];
          return DC && (lC = DC.split(";").reduce((function(CC, DC) {
            var lC = DC.split(":"),
              oC = lC[0],
              aC = lC.slice(1);
            return oC && aC.length > 0 && (CC[oC] = aC.join(":").trim()), CC
          }), {})), lC
        }(CC) : [];
      return LC({
        iconName: oC,
        prefix: aC,
        transform: mD,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: PC,
          styles: vC,
          attributes: AC
        }
      }, KC)
    }
    var So = al.styles;

    function Bo(CC) {
      var DC = "nest" === VD.autoReplaceSvg ? jo(CC, {
        styleParser: !1
      }) : jo(CC);
      return ~DC.extra.classes.indexOf(MD) ? ml("generateLayersText", CC, DC) : ml("generateSvgReplacementMutation", CC, DC)
    }

    function so(CC) {
      var DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!BC) return Promise.resolve();
      var lC = uC.documentElement.classList,
        oC = function(CC) {
          return lC.add("".concat(ED, "-").concat(CC))
        },
        aC = function(CC) {
          return lC.remove("".concat(ED, "-").concat(CC))
        },
        PC = VD.autoFetchSvg ? [].concat(bC(CD), bC(bD)) : UC.concat(Object.keys(So));
      PC.includes("fa") || PC.push("fa");
      var AC = [".".concat(MD, ":not([").concat(yD, "])")].concat(PC.map((function(CC) {
        return ".".concat(CC, ":not([").concat(yD, "])")
      }))).join(", ");
      if (0 === AC.length) return Promise.resolve();
      var KC = [];
      try {
        KC = GD(CC.querySelectorAll(AC))
      } catch (cC) {}
      if (!(KC.length > 0)) return Promise.resolve();
      oC("pending"), aC("complete");
      var LC = bo("onTree"),
        vC = KC.reduce((function(CC, DC) {
          try {
            var lC = Bo(DC);
            lC && CC.push(lC)
          } catch (cC) {
            wD || "MissingIcon" === cC.name && console.error(cC)
          }
          return CC
        }), []);
      return new Promise((function(CC, lC) {
        Promise.all(vC).then((function(lC) {
          Xo(lC, (function() {
            oC("active"), oC("complete"), aC("pending"), "function" === typeof DC && DC(), LC(), CC()
          }))
        })).catch((function(CC) {
          LC(), lC(CC)
        }))
      }))
    }

    function Zo(CC) {
      var DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Bo(CC).then((function(CC) {
        CC && Xo([CC], DC)
      }))
    }
    var Uo = function(CC) {
        var DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          lC = DC.transform,
          oC = void 0 === lC ? mD : lC,
          aC = DC.symbol,
          PC = void 0 !== aC && aC,
          AC = DC.mask,
          KC = void 0 === AC ? null : AC,
          vC = DC.maskId,
          bC = void 0 === vC ? null : vC,
          cC = DC.classes,
          hC = void 0 === cC ? [] : cC,
          kC = DC.attributes,
          QC = void 0 === kC ? {} : kC,
          rC = DC.styles,
          yC = void 0 === rC ? {} : rC;
        if (CC) {
          var iC = CC.prefix,
            XC = CC.iconName,
            RC = CC.icon;
          return Nl(LC({
            type: "icon"
          }, CC), (function() {
            return Wl("beforeDOMElementCreation", {
              iconDefinition: CC,
              params: DC
            }), pl({
              icons: {
                main: oo(RC),
                mask: KC ? oo(KC.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: iC,
              iconName: XC,
              transform: LC(LC({}, mD), oC),
              symbol: PC,
              maskId: bC,
              extra: {
                attributes: QC,
                styles: yC,
                classes: hC
              }
            })
          }))
        }
      },
      To = {
        mixout: function() {
          return {
            icon: (CC = Uo, function(DC) {
              var lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                oC = (DC || {}).icon ? DC : fl(DC || {}),
                aC = lC.mask;
              return aC && (aC = (aC || {}).icon ? aC : fl(aC || {})), CC(oC, LC(LC({}, lC), {}, {
                mask: aC
              }))
            })
          };
          var CC
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(CC) {
              return CC.treeCallback = so, CC.nodeCallback = Zo, CC
            }
          }
        },
        provides: function(CC) {
          CC.i2svg = function(CC) {
            var DC = CC.node,
              lC = void 0 === DC ? uC : DC,
              oC = CC.callback;
            return so(lC, void 0 === oC ? function() {} : oC)
          }, CC.generateSvgReplacementMutation = function(CC, DC) {
            var lC = DC.iconName,
              oC = DC.prefix,
              aC = DC.transform,
              PC = DC.symbol,
              AC = DC.mask,
              KC = DC.maskId,
              LC = DC.extra;
            return new Promise((function(DC, bC) {
              Promise.all([Po(lC, oC), AC.iconName ? Po(AC.iconName, AC.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(AC) {
                var bC = vC(AC, 2),
                  cC = bC[0],
                  hC = bC[1];
                DC([CC, pl({
                  icons: {
                    main: cC,
                    mask: hC
                  },
                  prefix: oC,
                  iconName: lC,
                  transform: aC,
                  symbol: PC,
                  maskId: KC,
                  extra: LC,
                  watchable: !0
                })])
              })).catch(bC)
            }))
          }, CC.generateAbstractIcon = function(CC) {
            var DC, lC = CC.children,
              oC = CC.attributes,
              aC = CC.main,
              PC = CC.transform,
              AC = YD(CC.styles);
            return AC.length > 0 && (oC.style = AC), ND(PC) && (DC = ml("generateAbstractTransformGrouping", {
              main: aC,
              transform: PC,
              containerWidth: aC.width,
              iconWidth: aC.width
            })), lC.push(DC || aC.icon), {
              children: lC,
              attributes: oC
            }
          }
        }
      },
      Mo = {
        mixout: function() {
          return {
            layer: function(CC) {
              var DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                lC = DC.classes,
                oC = void 0 === lC ? [] : lC;
              return Nl({
                type: "layer"
              }, (function() {
                Wl("beforeDOMElementCreation", {
                  assembler: CC,
                  params: DC
                });
                var lC = [];
                return CC((function(CC) {
                  Array.isArray(CC) ? CC.map((function(CC) {
                    lC = lC.concat(CC.abstract)
                  })) : lC = lC.concat(CC.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(VD.cssPrefix, "-layers")].concat(bC(oC)).join(" ")
                  },
                  children: lC
                }]
              }))
            }
          }
        }
      },
      Io = {
        mixout: function() {
          return {
            counter: function(CC) {
              var DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                lC = DC.title,
                oC = void 0 === lC ? null : lC,
                aC = DC.classes,
                PC = void 0 === aC ? [] : aC,
                AC = DC.attributes,
                KC = void 0 === AC ? {} : AC,
                vC = DC.styles,
                cC = void 0 === vC ? {} : vC;
              return Nl({
                type: "counter",
                content: CC
              }, (function() {
                return Wl("beforeDOMElementCreation", {
                    content: CC,
                    params: DC
                  }),
                  function(CC) {
                    var DC = CC.content,
                      lC = CC.extra,
                      oC = LC(LC({}, lC.attributes), {}, {
                        class: lC.classes.join(" ")
                      }),
                      aC = YD(lC.styles);
                    aC.length > 0 && (oC.style = aC);
                    var PC = [];
                    return PC.push({
                      tag: "span",
                      attributes: oC,
                      children: [DC]
                    }), PC
                  }({
                    content: CC.toString(),
                    title: oC,
                    extra: {
                      attributes: KC,
                      styles: cC,
                      classes: ["".concat(VD.cssPrefix, "-layers-counter")].concat(bC(PC))
                    }
                  })
              }))
            }
          }
        }
      },
      eo = {
        mixout: function() {
          return {
            text: function(CC) {
              var DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                lC = DC.transform,
                oC = void 0 === lC ? mD : lC,
                aC = DC.classes,
                PC = void 0 === aC ? [] : aC,
                AC = DC.attributes,
                KC = void 0 === AC ? {} : AC,
                vC = DC.styles,
                cC = void 0 === vC ? {} : vC;
              return Nl({
                type: "text",
                content: CC
              }, (function() {
                return Wl("beforeDOMElementCreation", {
                  content: CC,
                  params: DC
                }), Co({
                  content: CC,
                  transform: LC(LC({}, mD), oC),
                  extra: {
                    attributes: KC,
                    styles: cC,
                    classes: ["".concat(VD.cssPrefix, "-layers-text")].concat(bC(PC))
                  }
                })
              }))
            }
          }
        },
        provides: function(CC) {
          CC.generateLayersText = function(CC, DC) {
            var lC = DC.transform,
              oC = DC.extra,
              aC = null,
              PC = null;
            if (sC) {
              var AC = parseInt(getComputedStyle(CC).fontSize, 10),
                KC = CC.getBoundingClientRect();
              aC = KC.width / AC, PC = KC.height / AC
            }
            return Promise.resolve([CC, Co({
              content: CC.innerHTML,
              width: aC,
              height: PC,
              transform: lC,
              extra: oC,
              watchable: !0
            })])
          }
        }
      },
      qo = new RegExp('"', "ug"),
      to = [1105920, 1112319],
      Fo = LC(LC(LC(LC({}, {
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
      Jo = Object.keys(Fo).reduce((function(CC, DC) {
        return CC[DC.toLowerCase()] = Fo[DC], CC
      }), {}),
      Oo = Object.keys(Jo).reduce((function(CC, DC) {
        var lC = Jo[DC];
        return CC[DC] = lC[900] || bC(Object.entries(lC))[0][1], CC
      }), {});

    function Vo(CC, DC) {
      var lC = "".concat("data-fa-pseudo-element-pending").concat(DC.replace(":", "-"));
      return new Promise((function(oC, aC) {
        if (null !== CC.getAttribute(lC)) return oC();
        var PC = GD(CC.children).filter((function(CC) {
            return CC.getAttribute(iD) === DC
          }))[0],
          AC = wC.getComputedStyle(CC, DC),
          KC = AC.getPropertyValue("font-family"),
          vC = KC.match(ID),
          cC = AC.getPropertyValue("font-weight"),
          hC = AC.getPropertyValue("content");
        if (PC && !vC) return CC.removeChild(PC), oC();
        if (vC && "none" !== hC && "" !== hC) {
          var kC = AC.getPropertyValue("content"),
            QC = function(CC, DC) {
              var lC = CC.replace(/^['"]|['"]$/g, "").toLowerCase(),
                oC = parseInt(DC),
                aC = isNaN(oC) ? "normal" : oC;
              return (Jo[lC] || {})[aC] || Oo[lC]
            }(KC, cC),
            rC = function(CC) {
              return cl(bC(CC.replace(qo, ""))[0] || "")
            }(kC),
            yC = vC[0].startsWith("FontAwesome"),
            iC = function(CC) {
              var DC = CC.getPropertyValue("font-feature-settings").includes("ss01"),
                lC = CC.getPropertyValue("content").replace(qo, ""),
                oC = lC.codePointAt(0),
                aC = oC >= to[0] && oC <= to[1],
                PC = 2 === lC.length && lC[0] === lC[1];
              return aC || PC || DC
            }(AC),
            XC = Bl(QC, rC),
            RC = XC;
          if (yC) {
            var EC = function(CC) {
              var DC = nl[CC],
                lC = Bl("fas", CC);
              return DC || (lC ? {
                prefix: "fas",
                iconName: lC
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(rC);
            EC.iconName && EC.prefix && (XC = EC.iconName, QC = EC.prefix)
          }
          if (!XC || iC || PC && PC.getAttribute(XD) === QC && PC.getAttribute(RD) === RC) oC();
          else {
            CC.setAttribute(lC, RC), PC && CC.removeChild(PC);
            var xC = {
                iconName: null,
                prefix: null,
                transform: mD,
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
              nC = xC.extra;
            nC.attributes[iD] = DC, Po(XC, QC).then((function(aC) {
              var PC = pl(LC(LC({}, xC), {}, {
                  icons: {
                    main: aC,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: QC,
                  iconName: RC,
                  extra: nC,
                  watchable: !0
                })),
                AC = uC.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === DC ? CC.insertBefore(AC, CC.firstChild) : CC.appendChild(AC), AC.outerHTML = PC.map((function(CC) {
                return Ll(CC)
              })).join("\n"), CC.removeAttribute(lC), oC()
            })).catch(aC)
          }
        } else oC()
      }))
    }

    function Ho(CC) {
      return Promise.all([Vo(CC, "::before"), Vo(CC, "::after")])
    }

    function Wo(CC) {
      return CC.parentNode !== document.head && !~xD.indexOf(CC.tagName.toUpperCase()) && !CC.getAttribute(iD) && (!CC.parentNode || "svg" !== CC.parentNode.tagName)
    }
    var mo = function(CC) {
        return !!CC && nD.some((function(DC) {
          return CC.includes(DC)
        }))
      },
      fo = function(CC) {
        if (!CC) return [];
        var DC = new Set,
          lC = CC.split(/,(?![^()]*\))/).map((function(CC) {
            return CC.trim()
          }));
        lC = lC.flatMap((function(CC) {
          return CC.includes("(") ? CC : CC.split(",").map((function(CC) {
            return CC.trim()
          }))
        }));
        var oC, aC = PC(lC);
        try {
          for (aC.s(); !(oC = aC.n()).done;) {
            var AC = oC.value;
            if (mo(AC)) {
              var KC = nD.reduce((function(CC, DC) {
                return CC.replace(DC, "")
              }), AC);
              "" !== KC && "*" !== KC && DC.add(KC)
            }
          }
        } catch (LC) {
          aC.e(LC)
        } finally {
          aC.f()
        }
        return DC
      };

    function Go(CC) {
      if (BC) {
        var DC;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) DC = CC;
        else if (VD.searchPseudoElementsFullScan) DC = CC.querySelectorAll("*");
        else {
          var lC, oC = new Set,
            aC = PC(document.styleSheets);
          try {
            for (aC.s(); !(lC = aC.n()).done;) {
              var AC = lC.value;
              try {
                var KC, LC = PC(AC.cssRules);
                try {
                  for (LC.s(); !(KC = LC.n()).done;) {
                    var vC, bC = KC.value,
                      cC = PC(fo(bC.selectorText));
                    try {
                      for (cC.s(); !(vC = cC.n()).done;) {
                        var hC = vC.value;
                        oC.add(hC)
                      }
                    } catch (QC) {
                      cC.e(QC)
                    } finally {
                      cC.f()
                    }
                  }
                } catch (QC) {
                  LC.e(QC)
                } finally {
                  LC.f()
                }
              } catch (rC) {
                VD.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(AC.href, " (").concat(rC.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (QC) {
            aC.e(QC)
          } finally {
            aC.f()
          }
          if (!oC.size) return;
          var kC = Array.from(oC).join(", ");
          try {
            DC = CC.querySelectorAll(kC)
          } catch (yC) {}
        }
        return new Promise((function(CC, lC) {
          var oC = GD(DC).filter(Wo).map(Ho),
            aC = bo("searchPseudoElements");
          Eo(), Promise.all(oC).then((function() {
            aC(), xo(), CC()
          })).catch((function() {
            aC(), xo(), lC()
          }))
        }))
      }
    }
    var go = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(CC) {
              return CC.pseudoElementsCallback = Go, CC
            }
          }
        },
        provides: function(CC) {
          CC.pseudoElements2svg = function(CC) {
            var DC = CC.node,
              lC = void 0 === DC ? uC : DC;
            VD.searchPseudoElements && Go(lC)
          }
        }
      },
      zo = !1,
      Yo = function(CC) {
        return CC.toLowerCase().split(" ").reduce((function(CC, DC) {
          var lC = DC.toLowerCase().split("-"),
            oC = lC[0],
            aC = lC.slice(1).join("-");
          if (oC && "h" === aC) return CC.flipX = !0, CC;
          if (oC && "v" === aC) return CC.flipY = !0, CC;
          if (aC = parseFloat(aC), isNaN(aC)) return CC;
          switch (oC) {
            case "grow":
              CC.size = CC.size + aC;
              break;
            case "shrink":
              CC.size = CC.size - aC;
              break;
            case "left":
              CC.x = CC.x - aC;
              break;
            case "right":
              CC.x = CC.x + aC;
              break;
            case "up":
              CC.y = CC.y - aC;
              break;
            case "down":
              CC.y = CC.y + aC;
              break;
            case "rotate":
              CC.rotate = CC.rotate + aC
          }
          return CC
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      No = {
        mixout: function() {
          return {
            parse: {
              transform: function(CC) {
                return Yo(CC)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(CC, DC) {
              var lC = DC.getAttribute("data-fa-transform");
              return lC && (CC.transform = Yo(lC)), CC
            }
          }
        },
        provides: function(CC) {
          CC.generateAbstractTransformGrouping = function(CC) {
            var DC = CC.main,
              lC = CC.transform,
              oC = CC.containerWidth,
              aC = CC.iconWidth,
              PC = {
                transform: "translate(".concat(oC / 2, " 256)")
              },
              AC = "translate(".concat(32 * lC.x, ", ").concat(32 * lC.y, ") "),
              KC = "scale(".concat(lC.size / 16 * (lC.flipX ? -1 : 1), ", ").concat(lC.size / 16 * (lC.flipY ? -1 : 1), ") "),
              vC = "rotate(".concat(lC.rotate, " 0 0)"),
              bC = {
                outer: PC,
                inner: {
                  transform: "".concat(AC, " ").concat(KC, " ").concat(vC)
                },
                path: {
                  transform: "translate(".concat(aC / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: LC({}, bC.outer),
              children: [{
                tag: "g",
                attributes: LC({}, bC.inner),
                children: [{
                  tag: DC.icon.tag,
                  children: DC.icon.children,
                  attributes: LC(LC({}, DC.icon.attributes), bC.path)
                }]
              }]
            }
          }
        }
      },
      po = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Ca(CC) {
      var DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return CC.attributes && (CC.attributes.fill || DC) && (CC.attributes.fill = "black"), CC
    }
    var Da = {
        hooks: function() {
          return {
            parseNodeAttributes: function(CC, DC) {
              var lC = DC.getAttribute("data-fa-mask"),
                oC = lC ? Il(lC.split(" ").map((function(CC) {
                  return CC.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return oC.prefix || (oC.prefix = Ul()), CC.mask = oC, CC.maskId = DC.getAttribute("data-fa-mask-id"), CC
            }
          }
        },
        provides: function(CC) {
          CC.generateAbstractMask = function(CC) {
            var DC, lC = CC.children,
              oC = CC.attributes,
              aC = CC.main,
              PC = CC.mask,
              AC = CC.maskId,
              KC = CC.transform,
              vC = aC.width,
              bC = aC.icon,
              cC = PC.width,
              hC = PC.icon,
              kC = function(CC) {
                var DC = CC.transform,
                  lC = CC.containerWidth,
                  oC = CC.iconWidth,
                  aC = {
                    transform: "translate(".concat(lC / 2, " 256)")
                  },
                  PC = "translate(".concat(32 * DC.x, ", ").concat(32 * DC.y, ") "),
                  AC = "scale(".concat(DC.size / 16 * (DC.flipX ? -1 : 1), ", ").concat(DC.size / 16 * (DC.flipY ? -1 : 1), ") "),
                  KC = "rotate(".concat(DC.rotate, " 0 0)");
                return {
                  outer: aC,
                  inner: {
                    transform: "".concat(PC, " ").concat(AC, " ").concat(KC)
                  },
                  path: {
                    transform: "translate(".concat(oC / 2 * -1, " -256)")
                  }
                }
              }({
                transform: KC,
                containerWidth: cC,
                iconWidth: vC
              }),
              QC = {
                tag: "rect",
                attributes: LC(LC({}, po), {}, {
                  fill: "white"
                })
              },
              rC = bC.children ? {
                children: bC.children.map(Ca)
              } : {},
              yC = {
                tag: "g",
                attributes: LC({}, kC.inner),
                children: [Ca(LC({
                  tag: bC.tag,
                  attributes: LC(LC({}, bC.attributes), kC.path)
                }, rC))]
              },
              iC = {
                tag: "g",
                attributes: LC({}, kC.outer),
                children: [yC]
              },
              XC = "mask-".concat(AC || fD()),
              RC = "clip-".concat(AC || fD()),
              EC = {
                tag: "mask",
                attributes: LC(LC({}, po), {}, {
                  id: XC,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [QC, iC]
              },
              xC = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: RC
                  },
                  children: (DC = hC, "g" === DC.tag ? DC.children : [DC])
                }, EC]
              };
            return lC.push(xC, {
              tag: "rect",
              attributes: LC({
                fill: "currentColor",
                "clip-path": "url(#".concat(RC, ")"),
                mask: "url(#".concat(XC, ")")
              }, po)
            }), {
              children: lC,
              attributes: oC
            }
          }
        }
      },
      la = {
        provides: function(CC) {
          var DC = !1;
          wC.matchMedia && (DC = wC.matchMedia("(prefers-reduced-motion: reduce)").matches), CC.missingIconAbstract = function() {
            var CC = [],
              lC = {
                fill: "currentColor"
              },
              oC = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            CC.push({
              tag: "path",
              attributes: LC(LC({}, lC), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var aC = LC(LC({}, oC), {}, {
                attributeName: "opacity"
              }),
              PC = {
                tag: "circle",
                attributes: LC(LC({}, lC), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return DC || PC.children.push({
              tag: "animate",
              attributes: LC(LC({}, oC), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: LC(LC({}, aC), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), CC.push(PC), CC.push({
              tag: "path",
              attributes: LC(LC({}, lC), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: DC ? [] : [{
                tag: "animate",
                attributes: LC(LC({}, aC), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), DC || CC.push({
              tag: "path",
              attributes: LC(LC({}, lC), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: LC(LC({}, aC), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: CC
            }
          }
        }
      };
    ! function(CC, DC) {
      var lC = DC.mixoutsTo;
      Fl = CC, Jl = {}, Object.keys(Ol).forEach((function(CC) {
        -1 === Vl.indexOf(CC) && delete Ol[CC]
      })), Fl.forEach((function(CC) {
        var DC = CC.mixout ? CC.mixout() : {};
        if (Object.keys(DC).forEach((function(CC) {
            "function" === typeof DC[CC] && (lC[CC] = DC[CC]), "object" === hC(DC[CC]) && Object.keys(DC[CC]).forEach((function(oC) {
              lC[CC] || (lC[CC] = {}), lC[CC][oC] = DC[CC][oC]
            }))
          })), CC.hooks) {
          var oC = CC.hooks();
          Object.keys(oC).forEach((function(CC) {
            Jl[CC] || (Jl[CC] = []), Jl[CC].push(oC[CC])
          }))
        }
        CC.provides && CC.provides(Ol)
      }))
    }([ll, To, Mo, Io, eo, go, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Eo(), zo = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            wo(Hl("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            no && no.disconnect()
          },
          watch: function(CC) {
            var DC = CC.observeMutationsRoot;
            zo ? xo() : wo(Hl("mutationObserverCallbacks", {
              observeMutationsRoot: DC
            }))
          }
        }
      }
    }, No, Da, la, {
      hooks: function() {
        return {
          parseNodeAttributes: function(CC, DC) {
            var lC = DC.getAttribute("data-fa-symbol"),
              oC = null !== lC && ("" === lC || lC);
            return CC.symbol = oC, CC
          }
        }
      }
    }], {
      mixoutsTo: zl
    });
    var oa = zl.noAuto,
      aa = zl.config,
      Pa = zl.library,
      Aa = zl.dom,
      Ka = zl.parse,
      La = zl.findIconDefinition,
      va = zl.toHtml,
      ba = zl.icon,
      ca = zl.layer,
      ha = zl.text,
      ka = zl.counter
  },
  8018: CC => {
    CC.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);