/*! For license information please see li2brt.fa-renderer.9b763ab8.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  9224: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      FontAwesomeIcon: () => XT
    });
    var dT = NT(9217),
      yT = NT(7422),
      rT = NT.n(yT),
      xT = NT(78);

    function YT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function GT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != typeof TT || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != typeof dT) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == typeof wT ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function oT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function VT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? oT(Object(NT), !0).forEach((function(wT) {
          GT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : oT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function hT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || BT(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mT(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return YT(TT)
      }(TT) || function(TT) {
        if ("undefined" != typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || BT(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WT(TT) {
      return WT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, WT(TT)
    }

    function BT(TT, wT) {
      if (TT) {
        if ("string" == typeof TT) return YT(TT, wT);
        var NT = {}.toString.call(TT).slice(8, -1);
        return "Object" === NT && TT.constructor && (NT = TT.constructor.name), "Map" === NT || "Set" === NT ? Array.from(TT) : "Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT) ? YT(TT, wT) : void 0
      }
    }
    var FT;
    try {
      var RT = NT(9228);
      FT = RT.version
    } catch (lT) {
      FT = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function ST(TT) {
      var wT = TT.beat,
        NT = TT.fade,
        dT = TT.beatFade,
        yT = TT.bounce,
        rT = TT.shake,
        xT = TT.flash,
        YT = TT.spin,
        oT = TT.spinPulse,
        VT = TT.spinReverse,
        mT = TT.pulse,
        WT = TT.fixedWidth,
        BT = TT.inverse,
        RT = TT.border,
        ST = TT.listItem,
        AT = TT.flip,
        DT = TT.size,
        MT = TT.rotation,
        uT = TT.pull,
        fT = TT.swapOpacity,
        kT = TT.rotateBy,
        XT = TT.widthAuto,
        UT = function(TT, wT) {
          for (var NT = hT(TT.split("-"), 2), dT = NT[0], yT = NT[1], rT = hT(wT.split("-"), 2), xT = rT[0], YT = rT[1], GT = dT.split("."), oT = xT.split("."), VT = 0; VT < Math.max(GT.length, oT.length); VT++) {
            var mT = GT[VT] || "0",
              WT = oT[VT] || "0",
              BT = parseInt(mT, 10),
              FT = parseInt(WT, 10);
            if (BT !== FT) return BT > FT
          }
          for (var RT = 0; RT < Math.max(GT.length, oT.length); RT++) {
            var ST = GT[RT] || "0",
              AT = oT[RT] || "0";
            if (ST !== AT && ST.length !== AT.length) return ST.length < AT.length
          }
          return !(yT && !YT)
        }(FT, "7.0.0"),
        lT = GT(GT(GT(GT(GT(GT({
          "fa-beat": wT,
          "fa-fade": NT,
          "fa-beat-fade": dT,
          "fa-bounce": yT,
          "fa-shake": rT,
          "fa-flash": xT,
          "fa-spin": YT,
          "fa-spin-reverse": VT,
          "fa-spin-pulse": oT,
          "fa-pulse": mT,
          "fa-fw": WT,
          "fa-inverse": BT,
          "fa-border": RT,
          "fa-li": ST,
          "fa-flip": !0 === AT,
          "fa-flip-horizontal": "horizontal" === AT || "both" === AT,
          "fa-flip-vertical": "vertical" === AT || "both" === AT
        }, "fa-".concat(DT), "undefined" !== typeof DT && null !== DT), "fa-rotate-".concat(MT), "undefined" !== typeof MT && null !== MT && 0 !== MT), "fa-pull-".concat(uT), "undefined" !== typeof uT && null !== uT), "fa-swap-opacity", fT), "fa-rotate-by", UT && kT), "fa-width-auto", UT && XT);
      return Object.keys(lT).map((function(TT) {
        return lT[TT] ? TT : null
      })).filter((function(TT) {
        return TT
      }))
    }

    function AT(TT) {
      return wT = TT, (wT -= 0) === wT ? TT : (TT = TT.replace(/[\-_\s]+(.)?/g, (function(TT, wT) {
        return wT ? wT.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + TT.substr(1);
      var wT
    }
    var DT = ["style"];
    var MT = !1;
    try {
      MT = !0
    } catch (lT) {}

    function uT(TT) {
      return TT && "object" === WT(TT) && TT.prefix && TT.iconName && TT.icon ? TT : dT.parse.icon ? dT.parse.icon(TT) : null === TT ? null : TT && "object" === WT(TT) && TT.prefix && TT.iconName ? TT : Array.isArray(TT) && 2 === TT.length ? {
        prefix: TT[0],
        iconName: TT[1]
      } : "string" === typeof TT ? {
        prefix: "fas",
        iconName: TT
      } : void 0
    }

    function fT(TT, wT) {
      return Array.isArray(wT) && wT.length > 0 || !Array.isArray(wT) && wT ? GT({}, TT, wT) : {}
    }
    var kT = {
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
      XT = xT.forwardRef((function(TT, wT) {
        var NT = VT(VT({}, kT), TT),
          yT = NT.icon,
          rT = NT.mask,
          xT = NT.symbol,
          YT = NT.className,
          GT = NT.title,
          oT = NT.titleId,
          hT = NT.maskId,
          WT = uT(yT),
          BT = fT("classes", [].concat(mT(ST(NT)), mT((YT || "").split(" ")))),
          FT = fT("transform", "string" === typeof NT.transform ? dT.parse.transform(NT.transform) : NT.transform),
          RT = fT("mask", uT(rT)),
          AT = (0, dT.icon)(WT, VT(VT(VT(VT({}, BT), FT), RT), {}, {
            symbol: xT,
            title: GT,
            titleId: oT,
            maskId: hT
          }));
        if (!AT) return function() {
          var TT;
          !MT && console && "function" === typeof console.error && (TT = console).error.apply(TT, arguments)
        }("Could not find icon", WT), null;
        var DT = AT.abstract,
          XT = {
            ref: wT
          };
        return Object.keys(NT).forEach((function(TT) {
          kT.hasOwnProperty(TT) || (XT[TT] = NT[TT])
        })), UT(DT[0], XT)
      }));
    XT.displayName = "FontAwesomeIcon", XT.propTypes = {
      beat: rT().bool,
      border: rT().bool,
      beatFade: rT().bool,
      bounce: rT().bool,
      className: rT().string,
      fade: rT().bool,
      flash: rT().bool,
      mask: rT().oneOfType([rT().object, rT().array, rT().string]),
      maskId: rT().string,
      fixedWidth: rT().bool,
      inverse: rT().bool,
      flip: rT().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: rT().oneOfType([rT().object, rT().array, rT().string]),
      listItem: rT().bool,
      pull: rT().oneOf(["right", "left"]),
      pulse: rT().bool,
      rotation: rT().oneOf([0, 90, 180, 270]),
      rotateBy: rT().bool,
      shake: rT().bool,
      size: rT().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: rT().bool,
      spinPulse: rT().bool,
      spinReverse: rT().bool,
      symbol: rT().oneOfType([rT().bool, rT().string]),
      title: rT().string,
      titleId: rT().string,
      transform: rT().oneOfType([rT().string, rT().object]),
      swapOpacity: rT().bool,
      widthAuto: rT().bool
    };
    var UT = function TT(wT, NT) {
      var dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof NT) return NT;
      var yT = (NT.children || []).map((function(NT) {
          return TT(wT, NT)
        })),
        rT = Object.keys(NT.attributes || {}).reduce((function(TT, wT) {
          var dT = NT.attributes[wT];
          switch (wT) {
            case "class":
              TT.attrs.className = dT, delete NT.attributes.class;
              break;
            case "style":
              TT.attrs.style = dT.split(";").map((function(TT) {
                return TT.trim()
              })).filter((function(TT) {
                return TT
              })).reduce((function(TT, wT) {
                var NT, dT = wT.indexOf(":"),
                  yT = AT(wT.slice(0, dT)),
                  rT = wT.slice(dT + 1).trim();
                return yT.startsWith("webkit") ? TT[(NT = yT, NT.charAt(0).toUpperCase() + NT.slice(1))] = rT : TT[yT] = rT, TT
              }), {});
              break;
            default:
              0 === wT.indexOf("aria-") || 0 === wT.indexOf("data-") ? TT.attrs[wT.toLowerCase()] = dT : TT.attrs[AT(wT)] = dT
          }
          return TT
        }), {
          attrs: {}
        }),
        xT = dT.style,
        YT = void 0 === xT ? {} : xT,
        GT = function(TT, wT) {
          if (null == TT) return {};
          var NT, dT, yT = function(TT, wT) {
            if (null == TT) return {};
            var NT = {};
            for (var dT in TT)
              if ({}.hasOwnProperty.call(TT, dT)) {
                if (-1 !== wT.indexOf(dT)) continue;
                NT[dT] = TT[dT]
              } return NT
          }(TT, wT);
          if (Object.getOwnPropertySymbols) {
            var rT = Object.getOwnPropertySymbols(TT);
            for (dT = 0; dT < rT.length; dT++) NT = rT[dT], -1 === wT.indexOf(NT) && {}.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
          }
          return yT
        }(dT, DT);
      return rT.attrs.style = VT(VT({}, rT.attrs.style), YT), wT.apply(void 0, [NT.tag, VT(VT({}, rT.attrs), GT)].concat(mT(yT)))
    }.bind(null, xT.createElement)
  },
  7431: (TT, wT, NT) => {
    var dT = NT(7440);

    function yT() {}

    function rT() {}
    rT.resetWarningCache = yT, TT.exports = function() {
      function TT(TT, wT, NT, yT, rT, xT) {
        if (xT !== dT) {
          var YT = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw YT.name = "Invariant Violation", YT
        }
      }

      function wT() {
        return TT
      }
      TT.isRequired = TT;
      var NT = {
        array: TT,
        bigint: TT,
        bool: TT,
        func: TT,
        number: TT,
        object: TT,
        string: TT,
        symbol: TT,
        any: TT,
        arrayOf: wT,
        element: TT,
        elementType: TT,
        instanceOf: wT,
        node: TT,
        objectOf: wT,
        oneOf: wT,
        oneOfType: wT,
        shape: wT,
        exact: wT,
        checkPropTypes: rT,
        resetWarningCache: yT
      };
      return NT.PropTypes = NT, NT
    }
  },
  7422: (TT, wT, NT) => {
    TT.exports = NT(7431)()
  },
  7440: TT => {
    TT.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9217: (TT, wT, NT) => {
    function dT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function yT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, hT(dT.key), dT)
      }
    }

    function rT(TT, wT) {
      var NT = "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
      if (!NT) {
        if (Array.isArray(TT) || (NT = WT(TT)) || wT && TT && "number" == typeof TT.length) {
          NT && (TT = NT);
          var dT = 0,
            yT = function() {};
          return {
            s: yT,
            n: function() {
              return dT >= TT.length ? {
                done: !0
              } : {
                done: !1,
                value: TT[dT++]
              }
            },
            e: function(TT) {
              throw TT
            },
            f: yT
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var rT, xT = !0,
        YT = !1;
      return {
        s: function() {
          NT = NT.call(TT)
        },
        n: function() {
          var TT = NT.next();
          return xT = TT.done, TT
        },
        e: function(TT) {
          YT = !0, rT = TT
        },
        f: function() {
          try {
            xT || null == NT.return || NT.return()
          } finally {
            if (YT) throw rT
          }
        }
      }
    }

    function xT(TT, wT, NT) {
      return (wT = hT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function YT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function GT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? YT(Object(NT), !0).forEach((function(wT) {
          xT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : YT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function oT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || WT(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VT(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return dT(TT)
      }(TT) || function(TT) {
        if ("undefined" != typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || WT(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hT(TT) {
      var wT = function(TT, wT) {
        if ("object" != typeof TT || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != typeof dT) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == typeof wT ? wT : wT + ""
    }

    function mT(TT) {
      return mT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, mT(TT)
    }

    function WT(TT, wT) {
      if (TT) {
        if ("string" == typeof TT) return dT(TT, wT);
        var NT = {}.toString.call(TT).slice(8, -1);
        return "Object" === NT && TT.constructor && (NT = TT.constructor.name), "Map" === NT || "Set" === NT ? Array.from(TT) : "Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT) ? dT(TT, wT) : void 0
      }
    }
    NT.r(wT), NT.d(wT, {
      api: () => tN,
      config: () => ry,
      counter: () => By,
      dom: () => Yy,
      findIconDefinition: () => oy,
      icon: () => hy,
      layer: () => my,
      library: () => xy,
      noAuto: () => yy,
      parse: () => Gy,
      text: () => Wy,
      toHtml: () => Vy
    });
    var BT = function() {},
      FT = {},
      RT = {},
      ST = null,
      AT = {
        mark: BT,
        measure: BT
      };
    try {
      "undefined" !== typeof window && (FT = window), "undefined" !== typeof document && (RT = document), "undefined" !== typeof MutationObserver && (ST = MutationObserver), "undefined" !== typeof performance && (AT = performance)
    } catch (nT) {}
    var DT, MT, uT = (FT.navigator || {}).userAgent,
      fT = void 0 === uT ? "" : uT,
      kT = FT,
      XT = RT,
      UT = ST,
      lT = AT,
      bT = (kT.document, !!XT.documentElement && !!XT.head && "function" === typeof XT.addEventListener && "function" === typeof XT.createElement),
      gT = ~fT.indexOf("MSIE") || ~fT.indexOf("Trident/"),
      eT = {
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
      LT = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      ET = "classic",
      iT = "duotone",
      cT = "sharp",
      KT = "sharp-duotone",
      jT = "chisel",
      PT = "etch",
      qT = "graphite",
      zT = "jelly",
      sT = "jelly-duo",
      aT = "jelly-fill",
      pT = "notdog",
      nT = "notdog-duo",
      vT = "slab",
      JT = "slab-press",
      OT = "thumbprint",
      CT = "utility",
      ZT = "utility-duo",
      IT = "utility-fill",
      tT = "whiteboard",
      QT = [ET, iT, cT, KT, jT, PT, qT, zT, sT, aT, pT, nT, vT, JT, OT, CT, ZT, IT, tT],
      HT = (xT(xT(xT(xT(xT(xT(xT(xT(xT(xT(DT = {}, ET, "Classic"), iT, "Duotone"), cT, "Sharp"), KT, "Sharp Duotone"), jT, "Chisel"), PT, "Etch"), qT, "Graphite"), zT, "Jelly"), sT, "Jelly Duo"), aT, "Jelly Fill"), xT(xT(xT(xT(xT(xT(xT(xT(xT(DT, pT, "Notdog"), nT, "Notdog Duo"), vT, "Slab"), JT, "Slab Press"), OT, "Thumbprint"), CT, "Utility"), ZT, "Utility Duo"), IT, "Utility Fill"), tT, "Whiteboard"), new Map([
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
      Tw = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      ww = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Nw = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      dw = (xT(xT({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      yw = {
        "kit-duotone": "fakd"
      },
      rw = "duotone-group",
      xw = "swap-opacity",
      Yw = "primary",
      Gw = "secondary",
      ow = (xT(xT(xT(xT(xT(xT(xT(xT(xT(xT(MT = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), xT(xT(xT(xT(xT(xT(xT(xT(xT(MT, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), xT(xT({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Vw = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      hw = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      mw = hw.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Ww = [].concat(VT(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", rw, xw, Yw, Gw]).concat(hw.map((function(TT) {
        return "".concat(TT, "x")
      }))).concat(mw.map((function(TT) {
        return "w-".concat(TT)
      }))),
      Bw = "___FONT_AWESOME___",
      Fw = "svg-inline--fa",
      Rw = "data-fa-i2svg",
      Sw = "data-fa-pseudo-element",
      Aw = "data-prefix",
      Dw = "data-icon",
      Mw = "fontawesome-i2svg",
      uw = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      fw = ["::before", "::after", ":before", ":after"],
      kw = function() {
        try {
          return !0
        } catch (TT) {
          return !1
        }
      }();

    function Xw(TT) {
      return new Proxy(TT, {
        get: function(TT, wT) {
          return wT in TT ? TT[wT] : TT[ET]
        }
      })
    }
    var Uw = GT({}, eT);
    Uw[ET] = GT(GT(GT(GT({}, {
      "fa-duotone": "duotone"
    }), eT[ET]), ww), Nw);
    var lw = Xw(Uw),
      bw = GT({}, {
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
    bw[ET] = GT(GT(GT(GT({}, {
      duotone: "fad"
    }), bw[ET]), dw), yw);
    var gw = Xw(bw),
      ew = GT({}, ow);
    ew[ET] = GT(GT({}, ew[ET]), {
      fak: "fa-kit"
    });
    var Lw = Xw(ew),
      Ew = GT({}, {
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
    Ew[ET] = GT(GT({}, Ew[ET]), {
      "fa-kit": "fak"
    });
    Xw(Ew);
    var iw = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Kw = "fa-layers-text",
      jw = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Pw = (Xw(GT({}, {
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
      qw = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      zw = [].concat(VT(["kit"]), VT(Ww)),
      sw = kT.FontAwesomeConfig || {};
    if (XT && "function" === typeof XT.querySelector) {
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
      ].forEach((function(TT) {
        var wT = oT(TT, 2),
          NT = wT[0],
          dT = wT[1],
          yT = function(TT) {
            return "" === TT || "false" !== TT && ("true" === TT || TT)
          }(function(TT) {
            var wT = XT.querySelector("script[" + TT + "]");
            if (wT) return wT.getAttribute(TT)
          }(NT));
        void 0 !== yT && null !== yT && (sw[dT] = yT)
      }))
    }
    var aw = {
      styleDefault: "solid",
      familyDefault: ET,
      cssPrefix: "fa",
      replacementClass: Fw,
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
    sw.familyPrefix && (sw.cssPrefix = sw.familyPrefix);
    var pw = GT(GT({}, aw), sw);
    pw.autoReplaceSvg || (pw.observeMutations = !1);
    var nw = {};
    Object.keys(aw).forEach((function(TT) {
      Object.defineProperty(nw, TT, {
        enumerable: !0,
        set: function(wT) {
          pw[TT] = wT, vw.forEach((function(TT) {
            return TT(nw)
          }))
        },
        get: function() {
          return pw[TT]
        }
      })
    })), Object.defineProperty(nw, "familyPrefix", {
      enumerable: !0,
      set: function(TT) {
        pw.cssPrefix = TT, vw.forEach((function(TT) {
          return TT(nw)
        }))
      },
      get: function() {
        return pw.cssPrefix
      }
    }), kT.FontAwesomeConfig = nw;
    var vw = [];
    var Jw = 16,
      Ow = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function Cw() {
      for (var TT = 12, wT = ""; TT-- > 0;) wT += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return wT
    }

    function Zw(TT) {
      for (var wT = [], NT = (TT || []).length >>> 0; NT--;) wT[NT] = TT[NT];
      return wT
    }

    function Iw(TT) {
      return TT.classList ? Zw(TT.classList) : (TT.getAttribute("class") || "").split(" ").filter((function(TT) {
        return TT
      }))
    }

    function tw(TT) {
      return "".concat(TT).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Qw(TT) {
      return Object.keys(TT || {}).reduce((function(wT, NT) {
        return wT + "".concat(NT, ": ").concat(TT[NT].trim(), ";")
      }), "")
    }

    function Hw(TT) {
      return TT.size !== Ow.size || TT.x !== Ow.x || TT.y !== Ow.y || TT.rotate !== Ow.rotate || TT.flipX || TT.flipY
    }

    function TN() {
      var TT = "fa",
        wT = Fw,
        NT = nw.cssPrefix,
        dT = nw.replacementClass,
        yT = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (NT !== TT || dT !== wT) {
        var rT = new RegExp("\\.".concat(TT, "\\-"), "g"),
          xT = new RegExp("\\--".concat(TT, "\\-"), "g"),
          YT = new RegExp("\\.".concat(wT), "g");
        yT = yT.replace(rT, ".".concat(NT, "-")).replace(xT, "--".concat(NT, "-")).replace(YT, ".".concat(dT))
      }
      return yT
    }
    var wN = !1;

    function NN() {
      nw.autoAddCss && !wN && (! function(TT) {
        if (TT && bT) {
          var wT = XT.createElement("style");
          wT.setAttribute("type", "text/css"), wT.innerHTML = TT;
          for (var NT = XT.head.childNodes, dT = null, yT = NT.length - 1; yT > -1; yT--) {
            var rT = NT[yT],
              xT = (rT.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(xT) > -1 && (dT = rT)
          }
          XT.head.insertBefore(wT, dT)
        }
      }(TN()), wN = !0)
    }
    var dN = {
        mixout: function() {
          return {
            dom: {
              css: TN,
              insertCss: NN
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              NN()
            },
            beforeI2svg: function() {
              NN()
            }
          }
        }
      },
      yN = kT || {};
    yN[Bw] || (yN[Bw] = {}), yN[Bw].styles || (yN[Bw].styles = {}), yN[Bw].hooks || (yN[Bw].hooks = {}), yN[Bw].shims || (yN[Bw].shims = []);
    var rN = yN[Bw],
      xN = [],
      YN = function() {
        XT.removeEventListener("DOMContentLoaded", YN), GN = 1, xN.map((function(TT) {
          return TT()
        }))
      },
      GN = !1;

    function oN(TT) {
      var wT = TT.tag,
        NT = TT.attributes,
        dT = void 0 === NT ? {} : NT,
        yT = TT.children,
        rT = void 0 === yT ? [] : yT;
      return "string" === typeof TT ? tw(TT) : "<".concat(wT, " ").concat(function(TT) {
        return Object.keys(TT || {}).reduce((function(wT, NT) {
          return wT + "".concat(NT, '="').concat(tw(TT[NT]), '" ')
        }), "").trim()
      }(dT), ">").concat(rT.map(oN).join(""), "</").concat(wT, ">")
    }

    function VN(TT, wT, NT) {
      if (TT && TT[wT] && TT[wT][NT]) return {
        prefix: wT,
        iconName: NT,
        icon: TT[wT][NT]
      }
    }
    bT && ((GN = (XT.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(XT.readyState)) || XT.addEventListener("DOMContentLoaded", YN));
    var hN = function(TT, wT, NT, dT) {
      var yT, rT, xT, YT = Object.keys(TT),
        GT = YT.length,
        oT = void 0 !== dT ? function(TT, wT) {
          return function(NT, dT, yT, rT) {
            return TT.call(wT, NT, dT, yT, rT)
          }
        }(wT, dT) : wT;
      for (void 0 === NT ? (yT = 1, xT = TT[YT[0]]) : (yT = 0, xT = NT); yT < GT; yT++) xT = oT(xT, TT[rT = YT[yT]], rT, TT);
      return xT
    };

    function mN(TT) {
      return 1 !== VT(TT).length ? null : TT.codePointAt(0).toString(16)
    }

    function WN(TT) {
      return Object.keys(TT).reduce((function(wT, NT) {
        var dT = TT[NT];
        return !!dT.icon ? wT[dT.iconName] = dT.icon : wT[NT] = dT, wT
      }), {})
    }

    function BN(TT, wT) {
      var NT = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        dT = void 0 !== NT && NT,
        yT = WN(wT);
      "function" !== typeof rN.hooks.addPack || dT ? rN.styles[TT] = GT(GT({}, rN.styles[TT] || {}), yT) : rN.hooks.addPack(TT, WN(wT)), "fas" === TT && BN("fa", wT)
    }
    var FN = rN.styles,
      RN = rN.shims,
      SN = Object.keys(Lw),
      AN = SN.reduce((function(TT, wT) {
        return TT[wT] = Object.keys(Lw[wT]), TT
      }), {}),
      DN = null,
      MN = {},
      uN = {},
      fN = {},
      kN = {},
      XN = {};

    function UN(TT, wT) {
      var NT, dT = wT.split("-"),
        yT = dT[0],
        rT = dT.slice(1).join("-");
      return yT !== TT || "" === rT || (NT = rT, ~zw.indexOf(NT)) ? null : rT
    }
    var lN, bN = function() {
      var TT = function(TT) {
        return hN(FN, (function(wT, NT, dT) {
          return wT[dT] = hN(NT, TT, {}), wT
        }), {})
      };
      MN = TT((function(TT, wT, NT) {
        (wT[3] && (TT[wT[3]] = NT), wT[2]) && wT[2].filter((function(TT) {
          return "number" === typeof TT
        })).forEach((function(wT) {
          TT[wT.toString(16)] = NT
        }));
        return TT
      })), uN = TT((function(TT, wT, NT) {
        (TT[NT] = NT, wT[2]) && wT[2].filter((function(TT) {
          return "string" === typeof TT
        })).forEach((function(wT) {
          TT[wT] = NT
        }));
        return TT
      })), XN = TT((function(TT, wT, NT) {
        var dT = wT[2];
        return TT[NT] = NT, dT.forEach((function(wT) {
          TT[wT] = NT
        })), TT
      }));
      var wT = "far" in FN || nw.autoFetchSvg,
        NT = hN(RN, (function(TT, NT) {
          var dT = NT[0],
            yT = NT[1],
            rT = NT[2];
          return "far" !== yT || wT || (yT = "fas"), "string" === typeof dT && (TT.names[dT] = {
            prefix: yT,
            iconName: rT
          }), "number" === typeof dT && (TT.unicodes[dT.toString(16)] = {
            prefix: yT,
            iconName: rT
          }), TT
        }), {
          names: {},
          unicodes: {}
        });
      fN = NT.names, kN = NT.unicodes, DN = iN(nw.styleDefault, {
        family: nw.familyDefault
      })
    };

    function gN(TT, wT) {
      return (MN[TT] || {})[wT]
    }

    function eN(TT, wT) {
      return (XN[TT] || {})[wT]
    }

    function LN(TT) {
      return fN[TT] || {
        prefix: null,
        iconName: null
      }
    }

    function EN() {
      return DN
    }
    lN = function(TT) {
      DN = iN(TT.styleDefault, {
        family: nw.familyDefault
      })
    }, vw.push(lN), bN();

    function iN(TT) {
      var wT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        NT = void 0 === wT ? ET : wT,
        dT = lw[NT][TT];
      if (NT === iT && !TT) return "fad";
      var yT = gw[NT][TT] || gw[NT][dT],
        rT = TT in rN.styles ? TT : null;
      return yT || rT || null
    }

    function cN(TT) {
      return TT.sort().filter((function(TT, wT, NT) {
        return NT.indexOf(TT) === wT
      }))
    }
    var KN = Vw.concat(Tw);

    function jN(TT) {
      var wT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        NT = void 0 !== wT && wT,
        dT = null,
        yT = cN(TT.filter((function(TT) {
          return KN.includes(TT)
        }))),
        rT = cN(TT.filter((function(TT) {
          return !KN.includes(TT)
        }))),
        xT = oT(yT.filter((function(TT) {
          return dT = TT, !LT.includes(TT)
        })), 1)[0],
        YT = void 0 === xT ? null : xT,
        VT = function(TT) {
          var wT = ET,
            NT = SN.reduce((function(TT, wT) {
              return TT[wT] = "".concat(nw.cssPrefix, "-").concat(wT), TT
            }), {});
          return QT.forEach((function(dT) {
            (TT.includes(NT[dT]) || TT.some((function(TT) {
              return AN[dT].includes(TT)
            }))) && (wT = dT)
          })), wT
        }(yT),
        hT = GT(GT({}, function(TT) {
          var wT = [],
            NT = null;
          return TT.forEach((function(TT) {
            var dT = UN(nw.cssPrefix, TT);
            dT ? NT = dT : TT && wT.push(TT)
          })), {
            iconName: NT,
            rest: wT
          }
        }(rT)), {}, {
          prefix: iN(YT, {
            family: VT
          })
        });
      return GT(GT(GT({}, hT), function(TT) {
        var wT = TT.values,
          NT = TT.family,
          dT = TT.canonical,
          yT = TT.givenPrefix,
          rT = void 0 === yT ? "" : yT,
          xT = TT.styles,
          YT = void 0 === xT ? {} : xT,
          GT = TT.config,
          oT = void 0 === GT ? {} : GT,
          VT = NT === iT,
          hT = wT.includes("fa-duotone") || wT.includes("fad"),
          mT = "duotone" === oT.familyDefault,
          WT = "fad" === dT.prefix || "fa-duotone" === dT.prefix;
        !VT && (hT || mT || WT) && (dT.prefix = "fad");
        (wT.includes("fa-brands") || wT.includes("fab")) && (dT.prefix = "fab");
        if (!dT.prefix && PN.includes(NT)) {
          if (Object.keys(YT).find((function(TT) {
              return qN.includes(TT)
            })) || oT.autoFetchSvg) {
            var BT = HT.get(NT).defaultShortPrefixId;
            dT.prefix = BT, dT.iconName = eN(dT.prefix, dT.iconName) || dT.iconName
          }
        }
        "fa" !== dT.prefix && "fa" !== rT || (dT.prefix = EN() || "fas");
        return dT
      }({
        values: TT,
        family: VT,
        styles: FN,
        config: nw,
        canonical: hT,
        givenPrefix: dT
      })), function(TT, wT, NT) {
        var dT = NT.prefix,
          yT = NT.iconName;
        if (TT || !dT || !yT) return {
          prefix: dT,
          iconName: yT
        };
        var rT = "fa" === wT ? LN(yT) : {},
          xT = eN(dT, yT);
        yT = rT.iconName || xT || yT, "far" !== (dT = rT.prefix || dT) || FN.far || !FN.fas || nw.autoFetchSvg || (dT = "fas");
        return {
          prefix: dT,
          iconName: yT
        }
      }(NT, dT, hT))
    }
    var PN = QT.filter((function(TT) {
        return TT !== ET || TT !== iT
      })),
      qN = Object.keys(ow).filter((function(TT) {
        return TT !== ET
      })).map((function(TT) {
        return Object.keys(ow[TT])
      })).flat();
    var zN = function() {
        return function(TT, wT, NT) {
          return wT && yT(TT.prototype, wT), NT && yT(TT, NT), Object.defineProperty(TT, "prototype", {
            writable: !1
          }), TT
        }((function TT() {
          ! function(TT, wT) {
            if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
          }(this, TT), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var TT = this, wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
            var yT = NT.reduce(this._pullDefinitions, {});
            Object.keys(yT).forEach((function(wT) {
              TT.definitions[wT] = GT(GT({}, TT.definitions[wT] || {}), yT[wT]), BN(wT, yT[wT]);
              var NT = Lw[ET][wT];
              NT && BN(NT, yT[wT]), bN()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(TT, wT) {
            var NT = wT.prefix && wT.iconName && wT.icon ? {
              0: wT
            } : wT;
            return Object.keys(NT).map((function(wT) {
              var dT = NT[wT],
                yT = dT.prefix,
                rT = dT.iconName,
                xT = dT.icon,
                YT = xT[2];
              TT[yT] || (TT[yT] = {}), YT.length > 0 && YT.forEach((function(wT) {
                "string" === typeof wT && (TT[yT][wT] = xT)
              })), TT[yT][rT] = xT
            })), TT
          }
        }])
      }(),
      sN = [],
      aN = {},
      pN = {},
      nN = Object.keys(pN);

    function vN(TT, wT) {
      for (var NT = arguments.length, dT = new Array(NT > 2 ? NT - 2 : 0), yT = 2; yT < NT; yT++) dT[yT - 2] = arguments[yT];
      return (aN[TT] || []).forEach((function(TT) {
        wT = TT.apply(null, [wT].concat(dT))
      })), wT
    }

    function JN(TT) {
      for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
      (aN[TT] || []).forEach((function(TT) {
        TT.apply(null, NT)
      }))
    }

    function ON() {
      var TT = arguments[0],
        wT = Array.prototype.slice.call(arguments, 1);
      return pN[TT] ? pN[TT].apply(null, wT) : void 0
    }

    function CN(TT) {
      "fa" === TT.prefix && (TT.prefix = "fas");
      var wT = TT.iconName,
        NT = TT.prefix || EN();
      if (wT) return wT = eN(NT, wT) || wT, VN(ZN.definitions, NT, wT) || VN(rN.styles, NT, wT)
    }
    var ZN = new zN,
      IN = {
        i2svg: function() {
          var TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return bT ? (JN("beforeI2svg", TT), ON("pseudoElements2svg", TT), ON("i2svg", TT)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var TT, wT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            NT = wT.autoReplaceSvgRoot;
          !1 === nw.autoReplaceSvg && (nw.autoReplaceSvg = !0), nw.observeMutations = !0, TT = function() {
            QN({
              autoReplaceSvgRoot: NT
            }), JN("watch", wT)
          }, bT && (GN ? setTimeout(TT, 0) : xN.push(TT))
        }
      },
      tN = {
        noAuto: function() {
          nw.autoReplaceSvg = !1, nw.observeMutations = !1, JN("noAuto")
        },
        config: nw,
        dom: IN,
        parse: {
          icon: function(TT) {
            if (null === TT) return null;
            if ("object" === mT(TT) && TT.prefix && TT.iconName) return {
              prefix: TT.prefix,
              iconName: eN(TT.prefix, TT.iconName) || TT.iconName
            };
            if (Array.isArray(TT) && 2 === TT.length) {
              var wT = 0 === TT[1].indexOf("fa-") ? TT[1].slice(3) : TT[1],
                NT = iN(TT[0]);
              return {
                prefix: NT,
                iconName: eN(NT, wT) || wT
              }
            }
            if ("string" === typeof TT && (TT.indexOf("".concat(nw.cssPrefix, "-")) > -1 || TT.match(iw))) {
              var dT = jN(TT.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: dT.prefix || EN(),
                iconName: eN(dT.prefix, dT.iconName) || dT.iconName
              }
            }
            if ("string" === typeof TT) {
              var yT = EN();
              return {
                prefix: yT,
                iconName: eN(yT, TT) || TT
              }
            }
          }
        },
        library: ZN,
        findIconDefinition: CN,
        toHtml: oN
      },
      QN = function() {
        var TT = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          wT = void 0 === TT ? XT : TT;
        (Object.keys(rN.styles).length > 0 || nw.autoFetchSvg) && bT && nw.autoReplaceSvg && tN.dom.i2svg({
          node: wT
        })
      };

    function HN(TT, wT) {
      return Object.defineProperty(TT, "abstract", {
        get: wT
      }), Object.defineProperty(TT, "html", {
        get: function() {
          return TT.abstract.map((function(TT) {
            return oN(TT)
          }))
        }
      }), Object.defineProperty(TT, "node", {
        get: function() {
          if (bT) {
            var wT = XT.createElement("div");
            return wT.innerHTML = TT.html, wT.children
          }
        }
      }), TT
    }

    function Td(TT) {
      var wT = TT.icons,
        NT = wT.main,
        dT = wT.mask,
        yT = TT.prefix,
        rT = TT.iconName,
        xT = TT.transform,
        YT = TT.symbol,
        oT = TT.maskId,
        VT = TT.extra,
        hT = TT.watchable,
        mT = void 0 !== hT && hT,
        WT = dT.found ? dT : NT,
        BT = WT.width,
        FT = WT.height,
        RT = [nw.replacementClass, rT ? "".concat(nw.cssPrefix, "-").concat(rT) : ""].filter((function(TT) {
          return -1 === VT.classes.indexOf(TT)
        })).filter((function(TT) {
          return "" !== TT || !!TT
        })).concat(VT.classes).join(" "),
        ST = {
          children: [],
          attributes: GT(GT({}, VT.attributes), {}, {
            "data-prefix": yT,
            "data-icon": rT,
            class: RT,
            role: VT.attributes.role || "img",
            viewBox: "0 0 ".concat(BT, " ").concat(FT)
          })
        };
      (function(TT) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(wT) {
          return wT in TT
        }))
      })(VT.attributes) || VT.attributes["aria-hidden"] || (ST.attributes["aria-hidden"] = "true"), mT && (ST.attributes[Rw] = "");
      var AT = GT(GT({}, ST), {}, {
          prefix: yT,
          iconName: rT,
          main: NT,
          mask: dT,
          maskId: oT,
          transform: xT,
          symbol: YT,
          styles: GT({}, VT.styles)
        }),
        DT = dT.found && NT.found ? ON("generateAbstractMask", AT) || {
          children: [],
          attributes: {}
        } : ON("generateAbstractIcon", AT) || {
          children: [],
          attributes: {}
        },
        MT = DT.children,
        uT = DT.attributes;
      return AT.children = MT, AT.attributes = uT, YT ? function(TT) {
        var wT = TT.prefix,
          NT = TT.iconName,
          dT = TT.children,
          yT = TT.attributes,
          rT = TT.symbol,
          xT = !0 === rT ? "".concat(wT, "-").concat(nw.cssPrefix, "-").concat(NT) : rT;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: GT(GT({}, yT), {}, {
              id: xT
            }),
            children: dT
          }]
        }]
      }(AT) : function(TT) {
        var wT = TT.children,
          NT = TT.main,
          dT = TT.mask,
          yT = TT.attributes,
          rT = TT.styles,
          xT = TT.transform;
        if (Hw(xT) && NT.found && !dT.found) {
          var YT = {
            x: NT.width / NT.height / 2,
            y: .5
          };
          yT.style = Qw(GT(GT({}, rT), {}, {
            "transform-origin": "".concat(YT.x + xT.x / 16, "em ").concat(YT.y + xT.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: yT,
          children: wT
        }]
      }(AT)
    }

    function wd(TT) {
      var wT = TT.content,
        NT = TT.width,
        dT = TT.height,
        yT = TT.transform,
        rT = TT.extra,
        xT = TT.watchable,
        YT = void 0 !== xT && xT,
        oT = GT(GT({}, rT.attributes), {}, {
          class: rT.classes.join(" ")
        });
      YT && (oT[Rw] = "");
      var VT = GT({}, rT.styles);
      Hw(yT) && (VT.transform = function(TT) {
        var wT = TT.transform,
          NT = TT.width,
          dT = void 0 === NT ? 16 : NT,
          yT = TT.height,
          rT = void 0 === yT ? 16 : yT,
          xT = TT.startCentered,
          YT = void 0 !== xT && xT,
          GT = "";
        return GT += YT && gT ? "translate(".concat(wT.x / Jw - dT / 2, "em, ").concat(wT.y / Jw - rT / 2, "em) ") : YT ? "translate(calc(-50% + ".concat(wT.x / Jw, "em), calc(-50% + ").concat(wT.y / Jw, "em)) ") : "translate(".concat(wT.x / Jw, "em, ").concat(wT.y / Jw, "em) "), GT += "scale(".concat(wT.size / Jw * (wT.flipX ? -1 : 1), ", ").concat(wT.size / Jw * (wT.flipY ? -1 : 1), ") "), GT + "rotate(".concat(wT.rotate, "deg) ")
      }({
        transform: yT,
        startCentered: !0,
        width: NT,
        height: dT
      }), VT["-webkit-transform"] = VT.transform);
      var hT = Qw(VT);
      hT.length > 0 && (oT.style = hT);
      var mT = [];
      return mT.push({
        tag: "span",
        attributes: oT,
        children: [wT]
      }), mT
    }
    var Nd = rN.styles;

    function dd(TT) {
      var wT = TT[0],
        NT = TT[1],
        dT = oT(TT.slice(4), 1)[0];
      return {
        found: !0,
        width: wT,
        height: NT,
        icon: Array.isArray(dT) ? {
          tag: "g",
          attributes: {
            class: "".concat(nw.cssPrefix, "-").concat(qw.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(nw.cssPrefix, "-").concat(qw.SECONDARY),
              fill: "currentColor",
              d: dT[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(nw.cssPrefix, "-").concat(qw.PRIMARY),
              fill: "currentColor",
              d: dT[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: dT
          }
        }
      }
    }
    var yd = {
      found: !1,
      width: 512,
      height: 512
    };

    function rd(TT, wT) {
      var NT = wT;
      return "fa" === wT && null !== nw.styleDefault && (wT = EN()), new Promise((function(dT, yT) {
        if ("fa" === NT) {
          var rT = LN(TT) || {};
          TT = rT.iconName || TT, wT = rT.prefix || wT
        }
        if (TT && wT && Nd[wT] && Nd[wT][TT]) return dT(dd(Nd[wT][TT]));
        ! function(TT, wT) {
          kw || nw.showMissingIcons || !TT || console.error('Icon with name "'.concat(TT, '" and prefix "').concat(wT, '" is missing.'))
        }(TT, wT), dT(GT(GT({}, yd), {}, {
          icon: nw.showMissingIcons && TT && ON("missingIconAbstract") || {}
        }))
      }))
    }
    var xd = function() {},
      Yd = nw.measurePerformance && lT && lT.mark && lT.measure ? lT : {
        mark: xd,
        measure: xd
      },
      Gd = 'FA "7.2.0"',
      od = function(TT) {
        Yd.mark("".concat(Gd, " ").concat(TT, " ends")), Yd.measure("".concat(Gd, " ").concat(TT), "".concat(Gd, " ").concat(TT, " begins"), "".concat(Gd, " ").concat(TT, " ends"))
      },
      Vd = function(TT) {
        return Yd.mark("".concat(Gd, " ").concat(TT, " begins")),
          function() {
            return od(TT)
          }
      },
      hd = function() {};

    function md(TT) {
      return "string" === typeof(TT.getAttribute ? TT.getAttribute(Rw) : null)
    }

    function Wd(TT) {
      return XT.createElementNS("http://www.w3.org/2000/svg", TT)
    }

    function Bd(TT) {
      return XT.createElement(TT)
    }

    function Fd(TT) {
      var wT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        NT = void 0 === wT ? "svg" === TT.tag ? Wd : Bd : wT;
      if ("string" === typeof TT) return XT.createTextNode(TT);
      var dT = NT(TT.tag);
      return Object.keys(TT.attributes || []).forEach((function(wT) {
        dT.setAttribute(wT, TT.attributes[wT])
      })), (TT.children || []).forEach((function(TT) {
        dT.appendChild(Fd(TT, {
          ceFn: NT
        }))
      })), dT
    }
    var Rd = {
      replace: function(TT) {
        var wT = TT[0];
        if (wT.parentNode)
          if (TT[1].forEach((function(TT) {
              wT.parentNode.insertBefore(Fd(TT), wT)
            })), null === wT.getAttribute(Rw) && nw.keepOriginalSource) {
            var NT = XT.createComment(function(TT) {
              var wT = " ".concat(TT.outerHTML, " ");
              return "".concat(wT, "Font Awesome fontawesome.com ")
            }(wT));
            wT.parentNode.replaceChild(NT, wT)
          } else wT.remove()
      },
      nest: function(TT) {
        var wT = TT[0],
          NT = TT[1];
        if (~Iw(wT).indexOf(nw.replacementClass)) return Rd.replace(TT);
        var dT = new RegExp("".concat(nw.cssPrefix, "-.*"));
        if (delete NT[0].attributes.id, NT[0].attributes.class) {
          var yT = NT[0].attributes.class.split(" ").reduce((function(TT, wT) {
            return wT === nw.replacementClass || wT.match(dT) ? TT.toSvg.push(wT) : TT.toNode.push(wT), TT
          }), {
            toNode: [],
            toSvg: []
          });
          NT[0].attributes.class = yT.toSvg.join(" "), 0 === yT.toNode.length ? wT.removeAttribute("class") : wT.setAttribute("class", yT.toNode.join(" "))
        }
        var rT = NT.map((function(TT) {
          return oN(TT)
        })).join("\n");
        wT.setAttribute(Rw, ""), wT.innerHTML = rT
      }
    };

    function Sd(TT) {
      TT()
    }

    function Ad(TT, wT) {
      var NT = "function" === typeof wT ? wT : hd;
      if (0 === TT.length) NT();
      else {
        var dT = Sd;
        "async" === nw.mutateApproach && (dT = kT.requestAnimationFrame || Sd), dT((function() {
          var wT = !0 === nw.autoReplaceSvg ? Rd.replace : Rd[nw.autoReplaceSvg] || Rd.replace,
            dT = Vd("mutate");
          TT.map(wT), dT(), NT()
        }))
      }
    }
    var Dd = !1;

    function Md() {
      Dd = !0
    }

    function ud() {
      Dd = !1
    }
    var fd = null;

    function kd(TT) {
      if (UT && nw.observeMutations) {
        var wT = TT.treeCallback,
          NT = void 0 === wT ? hd : wT,
          dT = TT.nodeCallback,
          yT = void 0 === dT ? hd : dT,
          rT = TT.pseudoElementsCallback,
          xT = void 0 === rT ? hd : rT,
          YT = TT.observeMutationsRoot,
          GT = void 0 === YT ? XT : YT;
        fd = new UT((function(TT) {
          if (!Dd) {
            var wT = EN();
            Zw(TT).forEach((function(TT) {
              if ("childList" === TT.type && TT.addedNodes.length > 0 && !md(TT.addedNodes[0]) && (nw.searchPseudoElements && xT(TT.target), NT(TT.target)), "attributes" === TT.type && TT.target.parentNode && nw.searchPseudoElements && xT([TT.target], !0), "attributes" === TT.type && md(TT.target) && ~Pw.indexOf(TT.attributeName))
                if ("class" === TT.attributeName && function(TT) {
                    var wT = TT.getAttribute ? TT.getAttribute(Aw) : null,
                      NT = TT.getAttribute ? TT.getAttribute(Dw) : null;
                    return wT && NT
                  }(TT.target)) {
                  var dT = jN(Iw(TT.target)),
                    rT = dT.prefix,
                    YT = dT.iconName;
                  TT.target.setAttribute(Aw, rT || wT), YT && TT.target.setAttribute(Dw, YT)
                } else(GT = TT.target) && GT.classList && GT.classList.contains && GT.classList.contains(nw.replacementClass) && yT(TT.target);
              var GT
            }))
          }
        })), bT && fd.observe(GT, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Xd(TT) {
      var wT, NT, dT = TT.getAttribute("data-prefix"),
        yT = TT.getAttribute("data-icon"),
        rT = void 0 !== TT.innerText ? TT.innerText.trim() : "",
        xT = jN(Iw(TT));
      return xT.prefix || (xT.prefix = EN()), dT && yT && (xT.prefix = dT, xT.iconName = yT), xT.iconName && xT.prefix || (xT.prefix && rT.length > 0 && (xT.iconName = (wT = xT.prefix, NT = TT.innerText, (uN[wT] || {})[NT] || gN(xT.prefix, mN(TT.innerText)))), !xT.iconName && nw.autoFetchSvg && TT.firstChild && TT.firstChild.nodeType === Node.TEXT_NODE && (xT.iconName = TT.firstChild.data)), xT
    }

    function Ud(TT) {
      var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        NT = Xd(TT),
        dT = NT.iconName,
        yT = NT.prefix,
        rT = NT.rest,
        xT = function(TT) {
          return Zw(TT.attributes).reduce((function(TT, wT) {
            return "class" !== TT.name && "style" !== TT.name && (TT[wT.name] = wT.value), TT
          }), {})
        }(TT),
        YT = vN("parseNodeAttributes", {}, TT),
        oT = wT.styleParser ? function(TT) {
          var wT = TT.getAttribute("style"),
            NT = [];
          return wT && (NT = wT.split(";").reduce((function(TT, wT) {
            var NT = wT.split(":"),
              dT = NT[0],
              yT = NT.slice(1);
            return dT && yT.length > 0 && (TT[dT] = yT.join(":").trim()), TT
          }), {})), NT
        }(TT) : [];
      return GT({
        iconName: dT,
        prefix: yT,
        transform: Ow,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: rT,
          styles: oT,
          attributes: xT
        }
      }, YT)
    }
    var ld = rN.styles;

    function bd(TT) {
      var wT = "nest" === nw.autoReplaceSvg ? Ud(TT, {
        styleParser: !1
      }) : Ud(TT);
      return ~wT.extra.classes.indexOf(Kw) ? ON("generateLayersText", TT, wT) : ON("generateSvgReplacementMutation", TT, wT)
    }

    function gd(TT) {
      var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!bT) return Promise.resolve();
      var NT = XT.documentElement.classList,
        dT = function(TT) {
          return NT.add("".concat(Mw, "-").concat(TT))
        },
        yT = function(TT) {
          return NT.remove("".concat(Mw, "-").concat(TT))
        },
        rT = nw.autoFetchSvg ? [].concat(VT(Tw), VT(Vw)) : LT.concat(Object.keys(ld));
      rT.includes("fa") || rT.push("fa");
      var xT = [".".concat(Kw, ":not([").concat(Rw, "])")].concat(rT.map((function(TT) {
        return ".".concat(TT, ":not([").concat(Rw, "])")
      }))).join(", ");
      if (0 === xT.length) return Promise.resolve();
      var YT = [];
      try {
        YT = Zw(TT.querySelectorAll(xT))
      } catch (hT) {}
      if (!(YT.length > 0)) return Promise.resolve();
      dT("pending"), yT("complete");
      var GT = Vd("onTree"),
        oT = YT.reduce((function(TT, wT) {
          try {
            var NT = bd(wT);
            NT && TT.push(NT)
          } catch (hT) {
            kw || "MissingIcon" === hT.name && console.error(hT)
          }
          return TT
        }), []);
      return new Promise((function(TT, NT) {
        Promise.all(oT).then((function(NT) {
          Ad(NT, (function() {
            dT("active"), dT("complete"), yT("pending"), "function" === typeof wT && wT(), GT(), TT()
          }))
        })).catch((function(TT) {
          GT(), NT(TT)
        }))
      }))
    }

    function ed(TT) {
      var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      bd(TT).then((function(TT) {
        TT && Ad([TT], wT)
      }))
    }
    var Ld = function(TT) {
        var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          NT = wT.transform,
          dT = void 0 === NT ? Ow : NT,
          yT = wT.symbol,
          rT = void 0 !== yT && yT,
          xT = wT.mask,
          YT = void 0 === xT ? null : xT,
          oT = wT.maskId,
          VT = void 0 === oT ? null : oT,
          hT = wT.classes,
          mT = void 0 === hT ? [] : hT,
          WT = wT.attributes,
          BT = void 0 === WT ? {} : WT,
          FT = wT.styles,
          RT = void 0 === FT ? {} : FT;
        if (TT) {
          var ST = TT.prefix,
            AT = TT.iconName,
            DT = TT.icon;
          return HN(GT({
            type: "icon"
          }, TT), (function() {
            return JN("beforeDOMElementCreation", {
              iconDefinition: TT,
              params: wT
            }), Td({
              icons: {
                main: dd(DT),
                mask: YT ? dd(YT.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: ST,
              iconName: AT,
              transform: GT(GT({}, Ow), dT),
              symbol: rT,
              maskId: VT,
              extra: {
                attributes: BT,
                styles: RT,
                classes: mT
              }
            })
          }))
        }
      },
      Ed = {
        mixout: function() {
          return {
            icon: (TT = Ld, function(wT) {
              var NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                dT = (wT || {}).icon ? wT : CN(wT || {}),
                yT = NT.mask;
              return yT && (yT = (yT || {}).icon ? yT : CN(yT || {})), TT(dT, GT(GT({}, NT), {}, {
                mask: yT
              }))
            })
          };
          var TT
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(TT) {
              return TT.treeCallback = gd, TT.nodeCallback = ed, TT
            }
          }
        },
        provides: function(TT) {
          TT.i2svg = function(TT) {
            var wT = TT.node,
              NT = void 0 === wT ? XT : wT,
              dT = TT.callback;
            return gd(NT, void 0 === dT ? function() {} : dT)
          }, TT.generateSvgReplacementMutation = function(TT, wT) {
            var NT = wT.iconName,
              dT = wT.prefix,
              yT = wT.transform,
              rT = wT.symbol,
              xT = wT.mask,
              YT = wT.maskId,
              GT = wT.extra;
            return new Promise((function(wT, VT) {
              Promise.all([rd(NT, dT), xT.iconName ? rd(xT.iconName, xT.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(xT) {
                var VT = oT(xT, 2),
                  hT = VT[0],
                  mT = VT[1];
                wT([TT, Td({
                  icons: {
                    main: hT,
                    mask: mT
                  },
                  prefix: dT,
                  iconName: NT,
                  transform: yT,
                  symbol: rT,
                  maskId: YT,
                  extra: GT,
                  watchable: !0
                })])
              })).catch(VT)
            }))
          }, TT.generateAbstractIcon = function(TT) {
            var wT, NT = TT.children,
              dT = TT.attributes,
              yT = TT.main,
              rT = TT.transform,
              xT = Qw(TT.styles);
            return xT.length > 0 && (dT.style = xT), Hw(rT) && (wT = ON("generateAbstractTransformGrouping", {
              main: yT,
              transform: rT,
              containerWidth: yT.width,
              iconWidth: yT.width
            })), NT.push(wT || yT.icon), {
              children: NT,
              attributes: dT
            }
          }
        }
      },
      cd = {
        mixout: function() {
          return {
            layer: function(TT) {
              var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                NT = wT.classes,
                dT = void 0 === NT ? [] : NT;
              return HN({
                type: "layer"
              }, (function() {
                JN("beforeDOMElementCreation", {
                  assembler: TT,
                  params: wT
                });
                var NT = [];
                return TT((function(TT) {
                  Array.isArray(TT) ? TT.map((function(TT) {
                    NT = NT.concat(TT.abstract)
                  })) : NT = NT.concat(TT.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(nw.cssPrefix, "-layers")].concat(VT(dT)).join(" ")
                  },
                  children: NT
                }]
              }))
            }
          }
        }
      },
      Kd = {
        mixout: function() {
          return {
            counter: function(TT) {
              var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                NT = wT.title,
                dT = void 0 === NT ? null : NT,
                yT = wT.classes,
                rT = void 0 === yT ? [] : yT,
                xT = wT.attributes,
                YT = void 0 === xT ? {} : xT,
                oT = wT.styles,
                hT = void 0 === oT ? {} : oT;
              return HN({
                type: "counter",
                content: TT
              }, (function() {
                return JN("beforeDOMElementCreation", {
                    content: TT,
                    params: wT
                  }),
                  function(TT) {
                    var wT = TT.content,
                      NT = TT.extra,
                      dT = GT(GT({}, NT.attributes), {}, {
                        class: NT.classes.join(" ")
                      }),
                      yT = Qw(NT.styles);
                    yT.length > 0 && (dT.style = yT);
                    var rT = [];
                    return rT.push({
                      tag: "span",
                      attributes: dT,
                      children: [wT]
                    }), rT
                  }({
                    content: TT.toString(),
                    title: dT,
                    extra: {
                      attributes: YT,
                      styles: hT,
                      classes: ["".concat(nw.cssPrefix, "-layers-counter")].concat(VT(rT))
                    }
                  })
              }))
            }
          }
        }
      },
      jd = {
        mixout: function() {
          return {
            text: function(TT) {
              var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                NT = wT.transform,
                dT = void 0 === NT ? Ow : NT,
                yT = wT.classes,
                rT = void 0 === yT ? [] : yT,
                xT = wT.attributes,
                YT = void 0 === xT ? {} : xT,
                oT = wT.styles,
                hT = void 0 === oT ? {} : oT;
              return HN({
                type: "text",
                content: TT
              }, (function() {
                return JN("beforeDOMElementCreation", {
                  content: TT,
                  params: wT
                }), wd({
                  content: TT,
                  transform: GT(GT({}, Ow), dT),
                  extra: {
                    attributes: YT,
                    styles: hT,
                    classes: ["".concat(nw.cssPrefix, "-layers-text")].concat(VT(rT))
                  }
                })
              }))
            }
          }
        },
        provides: function(TT) {
          TT.generateLayersText = function(TT, wT) {
            var NT = wT.transform,
              dT = wT.extra,
              yT = null,
              rT = null;
            if (gT) {
              var xT = parseInt(getComputedStyle(TT).fontSize, 10),
                YT = TT.getBoundingClientRect();
              yT = YT.width / xT, rT = YT.height / xT
            }
            return Promise.resolve([TT, wd({
              content: TT.innerHTML,
              width: yT,
              height: rT,
              transform: NT,
              extra: dT,
              watchable: !0
            })])
          }
        }
      },
      Pd = new RegExp('"', "ug"),
      qd = [1105920, 1112319],
      zd = GT(GT(GT(GT({}, {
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
      sd = Object.keys(zd).reduce((function(TT, wT) {
        return TT[wT.toLowerCase()] = zd[wT], TT
      }), {}),
      pd = Object.keys(sd).reduce((function(TT, wT) {
        var NT = sd[wT];
        return TT[wT] = NT[900] || VT(Object.entries(NT))[0][1], TT
      }), {});

    function nd(TT, wT) {
      var NT = "".concat("data-fa-pseudo-element-pending").concat(wT.replace(":", "-"));
      return new Promise((function(dT, yT) {
        if (null !== TT.getAttribute(NT)) return dT();
        var rT = Zw(TT.children).filter((function(TT) {
            return TT.getAttribute(Sw) === wT
          }))[0],
          xT = kT.getComputedStyle(TT, wT),
          YT = xT.getPropertyValue("font-family"),
          oT = YT.match(jw),
          hT = xT.getPropertyValue("font-weight"),
          mT = xT.getPropertyValue("content");
        if (rT && !oT) return TT.removeChild(rT), dT();
        if (oT && "none" !== mT && "" !== mT) {
          var WT = xT.getPropertyValue("content"),
            BT = function(TT, wT) {
              var NT = TT.replace(/^['"]|['"]$/g, "").toLowerCase(),
                dT = parseInt(wT),
                yT = isNaN(dT) ? "normal" : dT;
              return (sd[NT] || {})[yT] || pd[NT]
            }(YT, hT),
            FT = function(TT) {
              return mN(VT(TT.replace(Pd, ""))[0] || "")
            }(WT),
            RT = oT[0].startsWith("FontAwesome"),
            ST = function(TT) {
              var wT = TT.getPropertyValue("font-feature-settings").includes("ss01"),
                NT = TT.getPropertyValue("content").replace(Pd, ""),
                dT = NT.codePointAt(0),
                yT = dT >= qd[0] && dT <= qd[1],
                rT = 2 === NT.length && NT[0] === NT[1];
              return yT || rT || wT
            }(xT),
            AT = gN(BT, FT),
            DT = AT;
          if (RT) {
            var MT = function(TT) {
              var wT = kN[TT],
                NT = gN("fas", TT);
              return wT || (NT ? {
                prefix: "fas",
                iconName: NT
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(FT);
            MT.iconName && MT.prefix && (AT = MT.iconName, BT = MT.prefix)
          }
          if (!AT || ST || rT && rT.getAttribute(Aw) === BT && rT.getAttribute(Dw) === DT) dT();
          else {
            TT.setAttribute(NT, DT), rT && TT.removeChild(rT);
            var uT = {
                iconName: null,
                prefix: null,
                transform: Ow,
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
              fT = uT.extra;
            fT.attributes[Sw] = wT, rd(AT, BT).then((function(yT) {
              var rT = Td(GT(GT({}, uT), {}, {
                  icons: {
                    main: yT,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: BT,
                  iconName: DT,
                  extra: fT,
                  watchable: !0
                })),
                xT = XT.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === wT ? TT.insertBefore(xT, TT.firstChild) : TT.appendChild(xT), xT.outerHTML = rT.map((function(TT) {
                return oN(TT)
              })).join("\n"), TT.removeAttribute(NT), dT()
            })).catch(yT)
          }
        } else dT()
      }))
    }

    function vd(TT) {
      return Promise.all([nd(TT, "::before"), nd(TT, "::after")])
    }

    function Jd(TT) {
      return TT.parentNode !== document.head && !~uw.indexOf(TT.tagName.toUpperCase()) && !TT.getAttribute(Sw) && (!TT.parentNode || "svg" !== TT.parentNode.tagName)
    }
    var Od = function(TT) {
        return !!TT && fw.some((function(wT) {
          return TT.includes(wT)
        }))
      },
      Cd = function(TT) {
        if (!TT) return [];
        var wT = new Set,
          NT = TT.split(/,(?![^()]*\))/).map((function(TT) {
            return TT.trim()
          }));
        NT = NT.flatMap((function(TT) {
          return TT.includes("(") ? TT : TT.split(",").map((function(TT) {
            return TT.trim()
          }))
        }));
        var dT, yT = rT(NT);
        try {
          for (yT.s(); !(dT = yT.n()).done;) {
            var xT = dT.value;
            if (Od(xT)) {
              var YT = fw.reduce((function(TT, wT) {
                return TT.replace(wT, "")
              }), xT);
              "" !== YT && "*" !== YT && wT.add(YT)
            }
          }
        } catch (GT) {
          yT.e(GT)
        } finally {
          yT.f()
        }
        return wT
      };

    function Zd(TT) {
      if (bT) {
        var wT;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) wT = TT;
        else if (nw.searchPseudoElementsFullScan) wT = TT.querySelectorAll("*");
        else {
          var NT, dT = new Set,
            yT = rT(document.styleSheets);
          try {
            for (yT.s(); !(NT = yT.n()).done;) {
              var xT = NT.value;
              try {
                var YT, GT = rT(xT.cssRules);
                try {
                  for (GT.s(); !(YT = GT.n()).done;) {
                    var oT, VT = YT.value,
                      hT = rT(Cd(VT.selectorText));
                    try {
                      for (hT.s(); !(oT = hT.n()).done;) {
                        var mT = oT.value;
                        dT.add(mT)
                      }
                    } catch (BT) {
                      hT.e(BT)
                    } finally {
                      hT.f()
                    }
                  }
                } catch (BT) {
                  GT.e(BT)
                } finally {
                  GT.f()
                }
              } catch (FT) {
                nw.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(xT.href, " (").concat(FT.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (BT) {
            yT.e(BT)
          } finally {
            yT.f()
          }
          if (!dT.size) return;
          var WT = Array.from(dT).join(", ");
          try {
            wT = TT.querySelectorAll(WT)
          } catch (RT) {}
        }
        return new Promise((function(TT, NT) {
          var dT = Zw(wT).filter(Jd).map(vd),
            yT = Vd("searchPseudoElements");
          Md(), Promise.all(dT).then((function() {
            yT(), ud(), TT()
          })).catch((function() {
            yT(), ud(), NT()
          }))
        }))
      }
    }
    var Id = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(TT) {
              return TT.pseudoElementsCallback = Zd, TT
            }
          }
        },
        provides: function(TT) {
          TT.pseudoElements2svg = function(TT) {
            var wT = TT.node,
              NT = void 0 === wT ? XT : wT;
            nw.searchPseudoElements && Zd(NT)
          }
        }
      },
      td = !1,
      Qd = function(TT) {
        return TT.toLowerCase().split(" ").reduce((function(TT, wT) {
          var NT = wT.toLowerCase().split("-"),
            dT = NT[0],
            yT = NT.slice(1).join("-");
          if (dT && "h" === yT) return TT.flipX = !0, TT;
          if (dT && "v" === yT) return TT.flipY = !0, TT;
          if (yT = parseFloat(yT), isNaN(yT)) return TT;
          switch (dT) {
            case "grow":
              TT.size = TT.size + yT;
              break;
            case "shrink":
              TT.size = TT.size - yT;
              break;
            case "left":
              TT.x = TT.x - yT;
              break;
            case "right":
              TT.x = TT.x + yT;
              break;
            case "up":
              TT.y = TT.y - yT;
              break;
            case "down":
              TT.y = TT.y + yT;
              break;
            case "rotate":
              TT.rotate = TT.rotate + yT
          }
          return TT
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Hd = {
        mixout: function() {
          return {
            parse: {
              transform: function(TT) {
                return Qd(TT)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(TT, wT) {
              var NT = wT.getAttribute("data-fa-transform");
              return NT && (TT.transform = Qd(NT)), TT
            }
          }
        },
        provides: function(TT) {
          TT.generateAbstractTransformGrouping = function(TT) {
            var wT = TT.main,
              NT = TT.transform,
              dT = TT.containerWidth,
              yT = TT.iconWidth,
              rT = {
                transform: "translate(".concat(dT / 2, " 256)")
              },
              xT = "translate(".concat(32 * NT.x, ", ").concat(32 * NT.y, ") "),
              YT = "scale(".concat(NT.size / 16 * (NT.flipX ? -1 : 1), ", ").concat(NT.size / 16 * (NT.flipY ? -1 : 1), ") "),
              oT = "rotate(".concat(NT.rotate, " 0 0)"),
              VT = {
                outer: rT,
                inner: {
                  transform: "".concat(xT, " ").concat(YT, " ").concat(oT)
                },
                path: {
                  transform: "translate(".concat(yT / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: GT({}, VT.outer),
              children: [{
                tag: "g",
                attributes: GT({}, VT.inner),
                children: [{
                  tag: wT.icon.tag,
                  children: wT.icon.children,
                  attributes: GT(GT({}, wT.icon.attributes), VT.path)
                }]
              }]
            }
          }
        }
      },
      Ty = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function wy(TT) {
      var wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return TT.attributes && (TT.attributes.fill || wT) && (TT.attributes.fill = "black"), TT
    }
    var Ny = {
        hooks: function() {
          return {
            parseNodeAttributes: function(TT, wT) {
              var NT = wT.getAttribute("data-fa-mask"),
                dT = NT ? jN(NT.split(" ").map((function(TT) {
                  return TT.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return dT.prefix || (dT.prefix = EN()), TT.mask = dT, TT.maskId = wT.getAttribute("data-fa-mask-id"), TT
            }
          }
        },
        provides: function(TT) {
          TT.generateAbstractMask = function(TT) {
            var wT, NT = TT.children,
              dT = TT.attributes,
              yT = TT.main,
              rT = TT.mask,
              xT = TT.maskId,
              YT = TT.transform,
              oT = yT.width,
              VT = yT.icon,
              hT = rT.width,
              mT = rT.icon,
              WT = function(TT) {
                var wT = TT.transform,
                  NT = TT.containerWidth,
                  dT = TT.iconWidth,
                  yT = {
                    transform: "translate(".concat(NT / 2, " 256)")
                  },
                  rT = "translate(".concat(32 * wT.x, ", ").concat(32 * wT.y, ") "),
                  xT = "scale(".concat(wT.size / 16 * (wT.flipX ? -1 : 1), ", ").concat(wT.size / 16 * (wT.flipY ? -1 : 1), ") "),
                  YT = "rotate(".concat(wT.rotate, " 0 0)");
                return {
                  outer: yT,
                  inner: {
                    transform: "".concat(rT, " ").concat(xT, " ").concat(YT)
                  },
                  path: {
                    transform: "translate(".concat(dT / 2 * -1, " -256)")
                  }
                }
              }({
                transform: YT,
                containerWidth: hT,
                iconWidth: oT
              }),
              BT = {
                tag: "rect",
                attributes: GT(GT({}, Ty), {}, {
                  fill: "white"
                })
              },
              FT = VT.children ? {
                children: VT.children.map(wy)
              } : {},
              RT = {
                tag: "g",
                attributes: GT({}, WT.inner),
                children: [wy(GT({
                  tag: VT.tag,
                  attributes: GT(GT({}, VT.attributes), WT.path)
                }, FT))]
              },
              ST = {
                tag: "g",
                attributes: GT({}, WT.outer),
                children: [RT]
              },
              AT = "mask-".concat(xT || Cw()),
              DT = "clip-".concat(xT || Cw()),
              MT = {
                tag: "mask",
                attributes: GT(GT({}, Ty), {}, {
                  id: AT,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [BT, ST]
              },
              uT = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: DT
                  },
                  children: (wT = mT, "g" === wT.tag ? wT.children : [wT])
                }, MT]
              };
            return NT.push(uT, {
              tag: "rect",
              attributes: GT({
                fill: "currentColor",
                "clip-path": "url(#".concat(DT, ")"),
                mask: "url(#".concat(AT, ")")
              }, Ty)
            }), {
              children: NT,
              attributes: dT
            }
          }
        }
      },
      dy = {
        provides: function(TT) {
          var wT = !1;
          kT.matchMedia && (wT = kT.matchMedia("(prefers-reduced-motion: reduce)").matches), TT.missingIconAbstract = function() {
            var TT = [],
              NT = {
                fill: "currentColor"
              },
              dT = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            TT.push({
              tag: "path",
              attributes: GT(GT({}, NT), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var yT = GT(GT({}, dT), {}, {
                attributeName: "opacity"
              }),
              rT = {
                tag: "circle",
                attributes: GT(GT({}, NT), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return wT || rT.children.push({
              tag: "animate",
              attributes: GT(GT({}, dT), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: GT(GT({}, yT), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), TT.push(rT), TT.push({
              tag: "path",
              attributes: GT(GT({}, NT), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: wT ? [] : [{
                tag: "animate",
                attributes: GT(GT({}, yT), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), wT || TT.push({
              tag: "path",
              attributes: GT(GT({}, NT), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: GT(GT({}, yT), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: TT
            }
          }
        }
      };
    ! function(TT, wT) {
      var NT = wT.mixoutsTo;
      sN = TT, aN = {}, Object.keys(pN).forEach((function(TT) {
        -1 === nN.indexOf(TT) && delete pN[TT]
      })), sN.forEach((function(TT) {
        var wT = TT.mixout ? TT.mixout() : {};
        if (Object.keys(wT).forEach((function(TT) {
            "function" === typeof wT[TT] && (NT[TT] = wT[TT]), "object" === mT(wT[TT]) && Object.keys(wT[TT]).forEach((function(dT) {
              NT[TT] || (NT[TT] = {}), NT[TT][dT] = wT[TT][dT]
            }))
          })), TT.hooks) {
          var dT = TT.hooks();
          Object.keys(dT).forEach((function(TT) {
            aN[TT] || (aN[TT] = []), aN[TT].push(dT[TT])
          }))
        }
        TT.provides && TT.provides(pN)
      }))
    }([dN, Ed, cd, Kd, jd, Id, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Md(), td = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            kd(vN("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            fd && fd.disconnect()
          },
          watch: function(TT) {
            var wT = TT.observeMutationsRoot;
            td ? ud() : kd(vN("mutationObserverCallbacks", {
              observeMutationsRoot: wT
            }))
          }
        }
      }
    }, Hd, Ny, dy, {
      hooks: function() {
        return {
          parseNodeAttributes: function(TT, wT) {
            var NT = wT.getAttribute("data-fa-symbol"),
              dT = null !== NT && ("" === NT || NT);
            return TT.symbol = dT, TT
          }
        }
      }
    }], {
      mixoutsTo: tN
    });
    var yy = tN.noAuto,
      ry = tN.config,
      xy = tN.library,
      Yy = tN.dom,
      Gy = tN.parse,
      oy = tN.findIconDefinition,
      Vy = tN.toHtml,
      hy = tN.icon,
      my = tN.layer,
      Wy = tN.text,
      By = tN.counter
  },
  9228: TT => {
    TT.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);