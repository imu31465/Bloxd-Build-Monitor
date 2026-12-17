/*! For license information please see kq0h7.fa-renderer.eb0c0544.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  10253: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      FontAwesomeIcon: () => sO
    });
    var TO = MO(10249),
      SO = MO(7908),
      HO = MO.n(SO),
      IO = MO(63);

    function uO(OO, DO) {
      (null == DO || DO > OO.length) && (DO = OO.length);
      for (var MO = 0, TO = Array(DO); MO < DO; MO++) TO[MO] = OO[MO];
      return TO
    }

    function kO(OO, DO, MO) {
      return (DO = function(OO) {
        var DO = function(OO, DO) {
          if ("object" != typeof OO || !OO) return OO;
          var MO = OO[Symbol.toPrimitive];
          if (void 0 !== MO) {
            var TO = MO.call(OO, DO || "default");
            if ("object" != typeof TO) return TO;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === DO ? String : Number)(OO)
        }(OO, "string");
        return "symbol" == typeof DO ? DO : DO + ""
      }(DO)) in OO ? Object.defineProperty(OO, DO, {
        value: MO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[DO] = MO, OO
    }

    function aO(OO, DO) {
      var MO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var TO = Object.getOwnPropertySymbols(OO);
        DO && (TO = TO.filter((function(DO) {
          return Object.getOwnPropertyDescriptor(OO, DO).enumerable
        }))), MO.push.apply(MO, TO)
      }
      return MO
    }

    function QO(OO) {
      for (var DO = 1; DO < arguments.length; DO++) {
        var MO = null != arguments[DO] ? arguments[DO] : {};
        DO % 2 ? aO(Object(MO), !0).forEach((function(DO) {
          kO(OO, DO, MO[DO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(MO)) : aO(Object(MO)).forEach((function(DO) {
          Object.defineProperty(OO, DO, Object.getOwnPropertyDescriptor(MO, DO))
        }))
      }
      return OO
    }

    function LO(OO, DO) {
      return function(OO) {
        if (Array.isArray(OO)) return OO
      }(OO) || function(OO, DO) {
        var MO = null == OO ? null : "undefined" != typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
        if (null != MO) {
          var TO, SO, HO, IO, uO = [],
            kO = !0,
            aO = !1;
          try {
            if (HO = (MO = MO.call(OO)).next, 0 === DO) {
              if (Object(MO) !== MO) return;
              kO = !1
            } else
              for (; !(kO = (TO = HO.call(MO)).done) && (uO.push(TO.value), uO.length !== DO); kO = !0);
          } catch (OO) {
            aO = !0, SO = OO
          } finally {
            try {
              if (!kO && null != MO.return && (IO = MO.return(), Object(IO) !== IO)) return
            } finally {
              if (aO) throw SO
            }
          }
          return uO
        }
      }(OO, DO) || EO(OO, DO) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gO(OO) {
      return function(OO) {
        if (Array.isArray(OO)) return uO(OO)
      }(OO) || function(OO) {
        if ("undefined" != typeof Symbol && null != OO[Symbol.iterator] || null != OO["@@iterator"]) return Array.from(OO)
      }(OO) || EO(OO) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zO(OO) {
      return zO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, zO(OO)
    }

    function EO(OO, DO) {
      if (OO) {
        if ("string" == typeof OO) return uO(OO, DO);
        var MO = {}.toString.call(OO).slice(8, -1);
        return "Object" === MO && OO.constructor && (MO = OO.constructor.name), "Map" === MO || "Set" === MO ? Array.from(OO) : "Arguments" === MO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(MO) ? uO(OO, DO) : void 0
      }
    }
    var PO;
    try {
      var xO = MO(10259);
      PO = xO.version
    } catch (RO) {
      PO = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function XO(OO) {
      var DO = OO.beat,
        MO = OO.fade,
        TO = OO.beatFade,
        SO = OO.bounce,
        HO = OO.shake,
        IO = OO.flash,
        uO = OO.spin,
        aO = OO.spinPulse,
        QO = OO.spinReverse,
        gO = OO.pulse,
        zO = OO.fixedWidth,
        EO = OO.inverse,
        xO = OO.border,
        XO = OO.listItem,
        pO = OO.flip,
        wO = OO.size,
        CO = OO.rotation,
        ZO = OO.pull,
        KO = OO.swapOpacity,
        UO = OO.rotateBy,
        sO = OO.widthAuto,
        AO = function(OO, DO) {
          for (var MO = LO(OO.split("-"), 2), TO = MO[0], SO = MO[1], HO = LO(DO.split("-"), 2), IO = HO[0], uO = HO[1], kO = TO.split("."), aO = IO.split("."), QO = 0; QO < Math.max(kO.length, aO.length); QO++) {
            var gO = kO[QO] || "0",
              zO = aO[QO] || "0",
              EO = parseInt(gO, 10),
              PO = parseInt(zO, 10);
            if (EO !== PO) return EO > PO
          }
          for (var xO = 0; xO < Math.max(kO.length, aO.length); xO++) {
            var XO = kO[xO] || "0",
              pO = aO[xO] || "0";
            if (XO !== pO && XO.length !== pO.length) return XO.length < pO.length
          }
          return !(SO && !uO)
        }(PO, "7.0.0"),
        RO = kO(kO(kO(kO(kO(kO({
          "fa-beat": DO,
          "fa-fade": MO,
          "fa-beat-fade": TO,
          "fa-bounce": SO,
          "fa-shake": HO,
          "fa-flash": IO,
          "fa-spin": uO,
          "fa-spin-reverse": QO,
          "fa-spin-pulse": aO,
          "fa-pulse": gO,
          "fa-fw": zO,
          "fa-inverse": EO,
          "fa-border": xO,
          "fa-li": XO,
          "fa-flip": !0 === pO,
          "fa-flip-horizontal": "horizontal" === pO || "both" === pO,
          "fa-flip-vertical": "vertical" === pO || "both" === pO
        }, "fa-".concat(wO), "undefined" !== typeof wO && null !== wO), "fa-rotate-".concat(CO), "undefined" !== typeof CO && null !== CO && 0 !== CO), "fa-pull-".concat(ZO), "undefined" !== typeof ZO && null !== ZO), "fa-swap-opacity", KO), "fa-rotate-by", AO && UO), "fa-width-auto", AO && sO);
      return Object.keys(RO).map((function(OO) {
        return RO[OO] ? OO : null
      })).filter((function(OO) {
        return OO
      }))
    }

    function pO(OO) {
      return DO = OO, (DO -= 0) === DO ? OO : (OO = OO.replace(/[\-_\s]+(.)?/g, (function(OO, DO) {
        return DO ? DO.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + OO.substr(1);
      var DO
    }
    var wO = ["style"];
    var CO = !1;
    try {
      CO = !0
    } catch (RO) {}

    function ZO(OO) {
      return OO && "object" === zO(OO) && OO.prefix && OO.iconName && OO.icon ? OO : TO.parse.icon ? TO.parse.icon(OO) : null === OO ? null : OO && "object" === zO(OO) && OO.prefix && OO.iconName ? OO : Array.isArray(OO) && 2 === OO.length ? {
        prefix: OO[0],
        iconName: OO[1]
      } : "string" === typeof OO ? {
        prefix: "fas",
        iconName: OO
      } : void 0
    }

    function KO(OO, DO) {
      return Array.isArray(DO) && DO.length > 0 || !Array.isArray(DO) && DO ? kO({}, OO, DO) : {}
    }
    var UO = {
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
      sO = IO.forwardRef((function(OO, DO) {
        var MO = QO(QO({}, UO), OO),
          SO = MO.icon,
          HO = MO.mask,
          IO = MO.symbol,
          uO = MO.className,
          kO = MO.title,
          aO = MO.titleId,
          LO = MO.maskId,
          zO = ZO(SO),
          EO = KO("classes", [].concat(gO(XO(MO)), gO((uO || "").split(" ")))),
          PO = KO("transform", "string" === typeof MO.transform ? TO.parse.transform(MO.transform) : MO.transform),
          xO = KO("mask", ZO(HO)),
          pO = (0, TO.icon)(zO, QO(QO(QO(QO({}, EO), PO), xO), {}, {
            symbol: IO,
            title: kO,
            titleId: aO,
            maskId: LO
          }));
        if (!pO) return function() {
          var OO;
          !CO && console && "function" === typeof console.error && (OO = console).error.apply(OO, arguments)
        }("Could not find icon", zO), null;
        var wO = pO.abstract,
          sO = {
            ref: DO
          };
        return Object.keys(MO).forEach((function(OO) {
          UO.hasOwnProperty(OO) || (sO[OO] = MO[OO])
        })), AO(wO[0], sO)
      }));
    sO.displayName = "FontAwesomeIcon", sO.propTypes = {
      beat: HO().bool,
      border: HO().bool,
      beatFade: HO().bool,
      bounce: HO().bool,
      className: HO().string,
      fade: HO().bool,
      flash: HO().bool,
      mask: HO().oneOfType([HO().object, HO().array, HO().string]),
      maskId: HO().string,
      fixedWidth: HO().bool,
      inverse: HO().bool,
      flip: HO().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: HO().oneOfType([HO().object, HO().array, HO().string]),
      listItem: HO().bool,
      pull: HO().oneOf(["right", "left"]),
      pulse: HO().bool,
      rotation: HO().oneOf([0, 90, 180, 270]),
      rotateBy: HO().bool,
      shake: HO().bool,
      size: HO().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: HO().bool,
      spinPulse: HO().bool,
      spinReverse: HO().bool,
      symbol: HO().oneOfType([HO().bool, HO().string]),
      title: HO().string,
      titleId: HO().string,
      transform: HO().oneOfType([HO().string, HO().object]),
      swapOpacity: HO().bool,
      widthAuto: HO().bool
    };
    var AO = function OO(DO, MO) {
      var TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof MO) return MO;
      var SO = (MO.children || []).map((function(MO) {
          return OO(DO, MO)
        })),
        HO = Object.keys(MO.attributes || {}).reduce((function(OO, DO) {
          var TO = MO.attributes[DO];
          switch (DO) {
            case "class":
              OO.attrs.className = TO, delete MO.attributes.class;
              break;
            case "style":
              OO.attrs.style = TO.split(";").map((function(OO) {
                return OO.trim()
              })).filter((function(OO) {
                return OO
              })).reduce((function(OO, DO) {
                var MO, TO = DO.indexOf(":"),
                  SO = pO(DO.slice(0, TO)),
                  HO = DO.slice(TO + 1).trim();
                return SO.startsWith("webkit") ? OO[(MO = SO, MO.charAt(0).toUpperCase() + MO.slice(1))] = HO : OO[SO] = HO, OO
              }), {});
              break;
            default:
              0 === DO.indexOf("aria-") || 0 === DO.indexOf("data-") ? OO.attrs[DO.toLowerCase()] = TO : OO.attrs[pO(DO)] = TO
          }
          return OO
        }), {
          attrs: {}
        }),
        IO = TO.style,
        uO = void 0 === IO ? {} : IO,
        kO = function(OO, DO) {
          if (null == OO) return {};
          var MO, TO, SO = function(OO, DO) {
            if (null == OO) return {};
            var MO = {};
            for (var TO in OO)
              if ({}.hasOwnProperty.call(OO, TO)) {
                if (-1 !== DO.indexOf(TO)) continue;
                MO[TO] = OO[TO]
              } return MO
          }(OO, DO);
          if (Object.getOwnPropertySymbols) {
            var HO = Object.getOwnPropertySymbols(OO);
            for (TO = 0; TO < HO.length; TO++) MO = HO[TO], -1 === DO.indexOf(MO) && {}.propertyIsEnumerable.call(OO, MO) && (SO[MO] = OO[MO])
          }
          return SO
        }(TO, wO);
      return HO.attrs.style = QO(QO({}, HO.attrs.style), uO), DO.apply(void 0, [MO.tag, QO(QO({}, HO.attrs), kO)].concat(gO(SO)))
    }.bind(null, IO.createElement)
  },
  7911: (OO, DO, MO) => {
    var TO = MO(7919);

    function SO() {}

    function HO() {}
    HO.resetWarningCache = SO, OO.exports = function() {
      function OO(OO, DO, MO, SO, HO, IO) {
        if (IO !== TO) {
          var uO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw uO.name = "Invariant Violation", uO
        }
      }

      function DO() {
        return OO
      }
      OO.isRequired = OO;
      var MO = {
        array: OO,
        bigint: OO,
        bool: OO,
        func: OO,
        number: OO,
        object: OO,
        string: OO,
        symbol: OO,
        any: OO,
        arrayOf: DO,
        element: OO,
        elementType: OO,
        instanceOf: DO,
        node: OO,
        objectOf: DO,
        oneOf: DO,
        oneOfType: DO,
        shape: DO,
        exact: DO,
        checkPropTypes: HO,
        resetWarningCache: SO
      };
      return MO.PropTypes = MO, MO
    }
  },
  7908: (OO, DO, MO) => {
    OO.exports = MO(7911)()
  },
  7919: OO => {
    OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10249: (OO, DO, MO) => {
    function TO(OO, DO) {
      (null == DO || DO > OO.length) && (DO = OO.length);
      for (var MO = 0, TO = Array(DO); MO < DO; MO++) TO[MO] = OO[MO];
      return TO
    }

    function SO(OO, DO) {
      for (var MO = 0; MO < DO.length; MO++) {
        var TO = DO[MO];
        TO.enumerable = TO.enumerable || !1, TO.configurable = !0, "value" in TO && (TO.writable = !0), Object.defineProperty(OO, LO(TO.key), TO)
      }
    }

    function HO(OO, DO) {
      var MO = "undefined" != typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
      if (!MO) {
        if (Array.isArray(OO) || (MO = zO(OO)) || DO && OO && "number" == typeof OO.length) {
          MO && (OO = MO);
          var TO = 0,
            SO = function() {};
          return {
            s: SO,
            n: function() {
              return TO >= OO.length ? {
                done: !0
              } : {
                done: !1,
                value: OO[TO++]
              }
            },
            e: function(OO) {
              throw OO
            },
            f: SO
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var HO, IO = !0,
        uO = !1;
      return {
        s: function() {
          MO = MO.call(OO)
        },
        n: function() {
          var OO = MO.next();
          return IO = OO.done, OO
        },
        e: function(OO) {
          uO = !0, HO = OO
        },
        f: function() {
          try {
            IO || null == MO.return || MO.return()
          } finally {
            if (uO) throw HO
          }
        }
      }
    }

    function IO(OO, DO, MO) {
      return (DO = LO(DO)) in OO ? Object.defineProperty(OO, DO, {
        value: MO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[DO] = MO, OO
    }

    function uO(OO, DO) {
      var MO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var TO = Object.getOwnPropertySymbols(OO);
        DO && (TO = TO.filter((function(DO) {
          return Object.getOwnPropertyDescriptor(OO, DO).enumerable
        }))), MO.push.apply(MO, TO)
      }
      return MO
    }

    function kO(OO) {
      for (var DO = 1; DO < arguments.length; DO++) {
        var MO = null != arguments[DO] ? arguments[DO] : {};
        DO % 2 ? uO(Object(MO), !0).forEach((function(DO) {
          IO(OO, DO, MO[DO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(MO)) : uO(Object(MO)).forEach((function(DO) {
          Object.defineProperty(OO, DO, Object.getOwnPropertyDescriptor(MO, DO))
        }))
      }
      return OO
    }

    function aO(OO, DO) {
      return function(OO) {
        if (Array.isArray(OO)) return OO
      }(OO) || function(OO, DO) {
        var MO = null == OO ? null : "undefined" != typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
        if (null != MO) {
          var TO, SO, HO, IO, uO = [],
            kO = !0,
            aO = !1;
          try {
            if (HO = (MO = MO.call(OO)).next, 0 === DO) {
              if (Object(MO) !== MO) return;
              kO = !1
            } else
              for (; !(kO = (TO = HO.call(MO)).done) && (uO.push(TO.value), uO.length !== DO); kO = !0);
          } catch (OO) {
            aO = !0, SO = OO
          } finally {
            try {
              if (!kO && null != MO.return && (IO = MO.return(), Object(IO) !== IO)) return
            } finally {
              if (aO) throw SO
            }
          }
          return uO
        }
      }(OO, DO) || zO(OO, DO) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QO(OO) {
      return function(OO) {
        if (Array.isArray(OO)) return TO(OO)
      }(OO) || function(OO) {
        if ("undefined" != typeof Symbol && null != OO[Symbol.iterator] || null != OO["@@iterator"]) return Array.from(OO)
      }(OO) || zO(OO) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LO(OO) {
      var DO = function(OO, DO) {
        if ("object" != typeof OO || !OO) return OO;
        var MO = OO[Symbol.toPrimitive];
        if (void 0 !== MO) {
          var TO = MO.call(OO, DO || "default");
          if ("object" != typeof TO) return TO;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === DO ? String : Number)(OO)
      }(OO, "string");
      return "symbol" == typeof DO ? DO : DO + ""
    }

    function gO(OO) {
      return gO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, gO(OO)
    }

    function zO(OO, DO) {
      if (OO) {
        if ("string" == typeof OO) return TO(OO, DO);
        var MO = {}.toString.call(OO).slice(8, -1);
        return "Object" === MO && OO.constructor && (MO = OO.constructor.name), "Map" === MO || "Set" === MO ? Array.from(OO) : "Arguments" === MO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(MO) ? TO(OO, DO) : void 0
      }
    }
    MO.r(DO), MO.d(DO, {
      api: () => VM,
      config: () => MS,
      counter: () => LS,
      dom: () => SS,
      findIconDefinition: () => IS,
      icon: () => kS,
      layer: () => aS,
      library: () => TS,
      noAuto: () => DS,
      parse: () => HS,
      text: () => QS,
      toHtml: () => uS
    });
    var EO = function() {},
      PO = {},
      xO = {},
      XO = null,
      pO = {
        mark: EO,
        measure: EO
      };
    try {
      "undefined" !== typeof window && (PO = window), "undefined" !== typeof document && (xO = document), "undefined" !== typeof MutationObserver && (XO = MutationObserver), "undefined" !== typeof performance && (pO = performance)
    } catch (BO) {}
    var wO, CO, ZO = (PO.navigator || {}).userAgent,
      KO = void 0 === ZO ? "" : ZO,
      UO = PO,
      sO = xO,
      AO = XO,
      RO = pO,
      jO = (UO.document, !!sO.documentElement && !!sO.head && "function" === typeof sO.addEventListener && "function" === typeof sO.createElement),
      eO = ~KO.indexOf("MSIE") || ~KO.indexOf("Trident/"),
      yO = {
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
      iO = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      YO = "classic",
      WO = "duotone",
      fO = "sharp",
      NO = "sharp-duotone",
      lO = "chisel",
      dO = "etch",
      qO = "graphite",
      hO = "jelly",
      rO = "jelly-duo",
      cO = "jelly-fill",
      JO = "notdog",
      BO = "notdog-duo",
      mO = "slab",
      FO = "slab-press",
      tO = "thumbprint",
      oO = "utility",
      vO = "utility-duo",
      VO = "utility-fill",
      bO = "whiteboard",
      GO = [YO, WO, fO, NO, lO, dO, qO, hO, rO, cO, JO, BO, mO, FO, tO, oO, vO, VO, bO],
      nO = (IO(IO(IO(IO(IO(IO(IO(IO(IO(IO(wO = {}, YO, "Classic"), WO, "Duotone"), fO, "Sharp"), NO, "Sharp Duotone"), lO, "Chisel"), dO, "Etch"), qO, "Graphite"), hO, "Jelly"), rO, "Jelly Duo"), cO, "Jelly Fill"), IO(IO(IO(IO(IO(IO(IO(IO(IO(wO, JO, "Notdog"), BO, "Notdog Duo"), mO, "Slab"), FO, "Slab Press"), tO, "Thumbprint"), oO, "Utility"), vO, "Utility Duo"), VO, "Utility Fill"), bO, "Whiteboard"), new Map([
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
      OD = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      DD = {
        fak: "kit",
        "fa-kit": "kit"
      },
      MD = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      TD = (IO(IO({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      SD = {
        "kit-duotone": "fakd"
      },
      HD = "duotone-group",
      ID = "swap-opacity",
      uD = "primary",
      kD = "secondary",
      aD = (IO(IO(IO(IO(IO(IO(IO(IO(IO(IO(CO = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), IO(IO(IO(IO(IO(IO(IO(IO(IO(CO, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), IO(IO({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      QD = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      LD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      gD = LD.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      zD = [].concat(QO(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", HD, ID, uD, kD]).concat(LD.map((function(OO) {
        return "".concat(OO, "x")
      }))).concat(gD.map((function(OO) {
        return "w-".concat(OO)
      }))),
      ED = "___FONT_AWESOME___",
      PD = "svg-inline--fa",
      xD = "data-fa-i2svg",
      XD = "data-fa-pseudo-element",
      pD = "data-prefix",
      wD = "data-icon",
      CD = "fontawesome-i2svg",
      ZD = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      KD = ["::before", "::after", ":before", ":after"],
      UD = function() {
        try {
          return !0
        } catch (OO) {
          return !1
        }
      }();

    function sD(OO) {
      return new Proxy(OO, {
        get: function(OO, DO) {
          return DO in OO ? OO[DO] : OO[YO]
        }
      })
    }
    var AD = kO({}, yO);
    AD[YO] = kO(kO(kO(kO({}, {
      "fa-duotone": "duotone"
    }), yO[YO]), DD), MD);
    var RD = sD(AD),
      jD = kO({}, {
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
    jD[YO] = kO(kO(kO(kO({}, {
      duotone: "fad"
    }), jD[YO]), TD), SD);
    var eD = sD(jD),
      yD = kO({}, aD);
    yD[YO] = kO(kO({}, yD[YO]), {
      fak: "fa-kit"
    });
    var iD = sD(yD),
      YD = kO({}, {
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
    YD[YO] = kO(kO({}, YD[YO]), {
      "fa-kit": "fak"
    });
    sD(YD);
    var WD = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      fD = "fa-layers-text",
      ND = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      lD = (sD(kO({}, {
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
      dD = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      qD = [].concat(QO(["kit"]), QO(zD)),
      hD = UO.FontAwesomeConfig || {};
    if (sO && "function" === typeof sO.querySelector) {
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
      ].forEach((function(OO) {
        var DO = aO(OO, 2),
          MO = DO[0],
          TO = DO[1],
          SO = function(OO) {
            return "" === OO || "false" !== OO && ("true" === OO || OO)
          }(function(OO) {
            var DO = sO.querySelector("script[" + OO + "]");
            if (DO) return DO.getAttribute(OO)
          }(MO));
        void 0 !== SO && null !== SO && (hD[TO] = SO)
      }))
    }
    var rD = {
      styleDefault: "solid",
      familyDefault: YO,
      cssPrefix: "fa",
      replacementClass: PD,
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
    hD.familyPrefix && (hD.cssPrefix = hD.familyPrefix);
    var cD = kO(kO({}, rD), hD);
    cD.autoReplaceSvg || (cD.observeMutations = !1);
    var JD = {};
    Object.keys(rD).forEach((function(OO) {
      Object.defineProperty(JD, OO, {
        enumerable: !0,
        set: function(DO) {
          cD[OO] = DO, BD.forEach((function(OO) {
            return OO(JD)
          }))
        },
        get: function() {
          return cD[OO]
        }
      })
    })), Object.defineProperty(JD, "familyPrefix", {
      enumerable: !0,
      set: function(OO) {
        cD.cssPrefix = OO, BD.forEach((function(OO) {
          return OO(JD)
        }))
      },
      get: function() {
        return cD.cssPrefix
      }
    }), UO.FontAwesomeConfig = JD;
    var BD = [];
    var mD = 16,
      FD = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function tD() {
      for (var OO = 12, DO = ""; OO-- > 0;) DO += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return DO
    }

    function oD(OO) {
      for (var DO = [], MO = (OO || []).length >>> 0; MO--;) DO[MO] = OO[MO];
      return DO
    }

    function vD(OO) {
      return OO.classList ? oD(OO.classList) : (OO.getAttribute("class") || "").split(" ").filter((function(OO) {
        return OO
      }))
    }

    function VD(OO) {
      return "".concat(OO).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function bD(OO) {
      return Object.keys(OO || {}).reduce((function(DO, MO) {
        return DO + "".concat(MO, ": ").concat(OO[MO].trim(), ";")
      }), "")
    }

    function GD(OO) {
      return OO.size !== FD.size || OO.x !== FD.x || OO.y !== FD.y || OO.rotate !== FD.rotate || OO.flipX || OO.flipY
    }

    function nD() {
      var OO = "fa",
        DO = PD,
        MO = JD.cssPrefix,
        TO = JD.replacementClass,
        SO = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (MO !== OO || TO !== DO) {
        var HO = new RegExp("\\.".concat(OO, "\\-"), "g"),
          IO = new RegExp("\\--".concat(OO, "\\-"), "g"),
          uO = new RegExp("\\.".concat(DO), "g");
        SO = SO.replace(HO, ".".concat(MO, "-")).replace(IO, "--".concat(MO, "-")).replace(uO, ".".concat(TO))
      }
      return SO
    }
    var OM = !1;

    function DM() {
      JD.autoAddCss && !OM && (! function(OO) {
        if (OO && jO) {
          var DO = sO.createElement("style");
          DO.setAttribute("type", "text/css"), DO.innerHTML = OO;
          for (var MO = sO.head.childNodes, TO = null, SO = MO.length - 1; SO > -1; SO--) {
            var HO = MO[SO],
              IO = (HO.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(IO) > -1 && (TO = HO)
          }
          sO.head.insertBefore(DO, TO)
        }
      }(nD()), OM = !0)
    }
    var MM = {
        mixout: function() {
          return {
            dom: {
              css: nD,
              insertCss: DM
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              DM()
            },
            beforeI2svg: function() {
              DM()
            }
          }
        }
      },
      TM = UO || {};
    TM[ED] || (TM[ED] = {}), TM[ED].styles || (TM[ED].styles = {}), TM[ED].hooks || (TM[ED].hooks = {}), TM[ED].shims || (TM[ED].shims = []);
    var SM = TM[ED],
      HM = [],
      IM = function() {
        sO.removeEventListener("DOMContentLoaded", IM), uM = 1, HM.map((function(OO) {
          return OO()
        }))
      },
      uM = !1;

    function kM(OO) {
      var DO = OO.tag,
        MO = OO.attributes,
        TO = void 0 === MO ? {} : MO,
        SO = OO.children,
        HO = void 0 === SO ? [] : SO;
      return "string" === typeof OO ? VD(OO) : "<".concat(DO, " ").concat(function(OO) {
        return Object.keys(OO || {}).reduce((function(DO, MO) {
          return DO + "".concat(MO, '="').concat(VD(OO[MO]), '" ')
        }), "").trim()
      }(TO), ">").concat(HO.map(kM).join(""), "</").concat(DO, ">")
    }

    function aM(OO, DO, MO) {
      if (OO && OO[DO] && OO[DO][MO]) return {
        prefix: DO,
        iconName: MO,
        icon: OO[DO][MO]
      }
    }
    jO && ((uM = (sO.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(sO.readyState)) || sO.addEventListener("DOMContentLoaded", IM));
    var QM = function(OO, DO, MO, TO) {
      var SO, HO, IO, uO = Object.keys(OO),
        kO = uO.length,
        aO = void 0 !== TO ? function(OO, DO) {
          return function(MO, TO, SO, HO) {
            return OO.call(DO, MO, TO, SO, HO)
          }
        }(DO, TO) : DO;
      for (void 0 === MO ? (SO = 1, IO = OO[uO[0]]) : (SO = 0, IO = MO); SO < kO; SO++) IO = aO(IO, OO[HO = uO[SO]], HO, OO);
      return IO
    };

    function LM(OO) {
      return 1 !== QO(OO).length ? null : OO.codePointAt(0).toString(16)
    }

    function gM(OO) {
      return Object.keys(OO).reduce((function(DO, MO) {
        var TO = OO[MO];
        return !!TO.icon ? DO[TO.iconName] = TO.icon : DO[MO] = TO, DO
      }), {})
    }

    function zM(OO, DO) {
      var MO = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        TO = void 0 !== MO && MO,
        SO = gM(DO);
      "function" !== typeof SM.hooks.addPack || TO ? SM.styles[OO] = kO(kO({}, SM.styles[OO] || {}), SO) : SM.hooks.addPack(OO, gM(DO)), "fas" === OO && zM("fa", DO)
    }
    var EM = SM.styles,
      PM = SM.shims,
      xM = Object.keys(iD),
      XM = xM.reduce((function(OO, DO) {
        return OO[DO] = Object.keys(iD[DO]), OO
      }), {}),
      pM = null,
      wM = {},
      CM = {},
      ZM = {},
      KM = {},
      UM = {};

    function sM(OO, DO) {
      var MO, TO = DO.split("-"),
        SO = TO[0],
        HO = TO.slice(1).join("-");
      return SO !== OO || "" === HO || (MO = HO, ~qD.indexOf(MO)) ? null : HO
    }
    var AM, RM = function() {
      var OO = function(OO) {
        return QM(EM, (function(DO, MO, TO) {
          return DO[TO] = QM(MO, OO, {}), DO
        }), {})
      };
      wM = OO((function(OO, DO, MO) {
        (DO[3] && (OO[DO[3]] = MO), DO[2]) && DO[2].filter((function(OO) {
          return "number" === typeof OO
        })).forEach((function(DO) {
          OO[DO.toString(16)] = MO
        }));
        return OO
      })), CM = OO((function(OO, DO, MO) {
        (OO[MO] = MO, DO[2]) && DO[2].filter((function(OO) {
          return "string" === typeof OO
        })).forEach((function(DO) {
          OO[DO] = MO
        }));
        return OO
      })), UM = OO((function(OO, DO, MO) {
        var TO = DO[2];
        return OO[MO] = MO, TO.forEach((function(DO) {
          OO[DO] = MO
        })), OO
      }));
      var DO = "far" in EM || JD.autoFetchSvg,
        MO = QM(PM, (function(OO, MO) {
          var TO = MO[0],
            SO = MO[1],
            HO = MO[2];
          return "far" !== SO || DO || (SO = "fas"), "string" === typeof TO && (OO.names[TO] = {
            prefix: SO,
            iconName: HO
          }), "number" === typeof TO && (OO.unicodes[TO.toString(16)] = {
            prefix: SO,
            iconName: HO
          }), OO
        }), {
          names: {},
          unicodes: {}
        });
      ZM = MO.names, KM = MO.unicodes, pM = YM(JD.styleDefault, {
        family: JD.familyDefault
      })
    };

    function jM(OO, DO) {
      return (wM[OO] || {})[DO]
    }

    function eM(OO, DO) {
      return (UM[OO] || {})[DO]
    }

    function yM(OO) {
      return ZM[OO] || {
        prefix: null,
        iconName: null
      }
    }

    function iM() {
      return pM
    }
    AM = function(OO) {
      pM = YM(OO.styleDefault, {
        family: JD.familyDefault
      })
    }, BD.push(AM), RM();

    function YM(OO) {
      var DO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        MO = void 0 === DO ? YO : DO,
        TO = RD[MO][OO];
      if (MO === WO && !OO) return "fad";
      var SO = eD[MO][OO] || eD[MO][TO],
        HO = OO in SM.styles ? OO : null;
      return SO || HO || null
    }

    function WM(OO) {
      return OO.sort().filter((function(OO, DO, MO) {
        return MO.indexOf(OO) === DO
      }))
    }
    var fM = QD.concat(OD);

    function NM(OO) {
      var DO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        MO = void 0 !== DO && DO,
        TO = null,
        SO = WM(OO.filter((function(OO) {
          return fM.includes(OO)
        }))),
        HO = WM(OO.filter((function(OO) {
          return !fM.includes(OO)
        }))),
        IO = aO(SO.filter((function(OO) {
          return TO = OO, !iO.includes(OO)
        })), 1)[0],
        uO = void 0 === IO ? null : IO,
        QO = function(OO) {
          var DO = YO,
            MO = xM.reduce((function(OO, DO) {
              return OO[DO] = "".concat(JD.cssPrefix, "-").concat(DO), OO
            }), {});
          return GO.forEach((function(TO) {
            (OO.includes(MO[TO]) || OO.some((function(OO) {
              return XM[TO].includes(OO)
            }))) && (DO = TO)
          })), DO
        }(SO),
        LO = kO(kO({}, function(OO) {
          var DO = [],
            MO = null;
          return OO.forEach((function(OO) {
            var TO = sM(JD.cssPrefix, OO);
            TO ? MO = TO : OO && DO.push(OO)
          })), {
            iconName: MO,
            rest: DO
          }
        }(HO)), {}, {
          prefix: YM(uO, {
            family: QO
          })
        });
      return kO(kO(kO({}, LO), function(OO) {
        var DO = OO.values,
          MO = OO.family,
          TO = OO.canonical,
          SO = OO.givenPrefix,
          HO = void 0 === SO ? "" : SO,
          IO = OO.styles,
          uO = void 0 === IO ? {} : IO,
          kO = OO.config,
          aO = void 0 === kO ? {} : kO,
          QO = MO === WO,
          LO = DO.includes("fa-duotone") || DO.includes("fad"),
          gO = "duotone" === aO.familyDefault,
          zO = "fad" === TO.prefix || "fa-duotone" === TO.prefix;
        !QO && (LO || gO || zO) && (TO.prefix = "fad");
        (DO.includes("fa-brands") || DO.includes("fab")) && (TO.prefix = "fab");
        if (!TO.prefix && lM.includes(MO)) {
          if (Object.keys(uO).find((function(OO) {
              return dM.includes(OO)
            })) || aO.autoFetchSvg) {
            var EO = nO.get(MO).defaultShortPrefixId;
            TO.prefix = EO, TO.iconName = eM(TO.prefix, TO.iconName) || TO.iconName
          }
        }
        "fa" !== TO.prefix && "fa" !== HO || (TO.prefix = iM() || "fas");
        return TO
      }({
        values: OO,
        family: QO,
        styles: EM,
        config: JD,
        canonical: LO,
        givenPrefix: TO
      })), function(OO, DO, MO) {
        var TO = MO.prefix,
          SO = MO.iconName;
        if (OO || !TO || !SO) return {
          prefix: TO,
          iconName: SO
        };
        var HO = "fa" === DO ? yM(SO) : {},
          IO = eM(TO, SO);
        SO = HO.iconName || IO || SO, "far" !== (TO = HO.prefix || TO) || EM.far || !EM.fas || JD.autoFetchSvg || (TO = "fas");
        return {
          prefix: TO,
          iconName: SO
        }
      }(MO, TO, LO))
    }
    var lM = GO.filter((function(OO) {
        return OO !== YO || OO !== WO
      })),
      dM = Object.keys(aD).filter((function(OO) {
        return OO !== YO
      })).map((function(OO) {
        return Object.keys(aD[OO])
      })).flat();
    var qM = function() {
        return function(OO, DO, MO) {
          return DO && SO(OO.prototype, DO), MO && SO(OO, MO), Object.defineProperty(OO, "prototype", {
            writable: !1
          }), OO
        }((function OO() {
          ! function(OO, DO) {
            if (!(OO instanceof DO)) throw new TypeError("Cannot call a class as a function")
          }(this, OO), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var OO = this, DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
            var SO = MO.reduce(this._pullDefinitions, {});
            Object.keys(SO).forEach((function(DO) {
              OO.definitions[DO] = kO(kO({}, OO.definitions[DO] || {}), SO[DO]), zM(DO, SO[DO]);
              var MO = iD[YO][DO];
              MO && zM(MO, SO[DO]), RM()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(OO, DO) {
            var MO = DO.prefix && DO.iconName && DO.icon ? {
              0: DO
            } : DO;
            return Object.keys(MO).map((function(DO) {
              var TO = MO[DO],
                SO = TO.prefix,
                HO = TO.iconName,
                IO = TO.icon,
                uO = IO[2];
              OO[SO] || (OO[SO] = {}), uO.length > 0 && uO.forEach((function(DO) {
                "string" === typeof DO && (OO[SO][DO] = IO)
              })), OO[SO][HO] = IO
            })), OO
          }
        }])
      }(),
      hM = [],
      rM = {},
      cM = {},
      JM = Object.keys(cM);

    function BM(OO, DO) {
      for (var MO = arguments.length, TO = new Array(MO > 2 ? MO - 2 : 0), SO = 2; SO < MO; SO++) TO[SO - 2] = arguments[SO];
      return (rM[OO] || []).forEach((function(OO) {
        DO = OO.apply(null, [DO].concat(TO))
      })), DO
    }

    function mM(OO) {
      for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
      (rM[OO] || []).forEach((function(OO) {
        OO.apply(null, MO)
      }))
    }

    function FM() {
      var OO = arguments[0],
        DO = Array.prototype.slice.call(arguments, 1);
      return cM[OO] ? cM[OO].apply(null, DO) : void 0
    }

    function tM(OO) {
      "fa" === OO.prefix && (OO.prefix = "fas");
      var DO = OO.iconName,
        MO = OO.prefix || iM();
      if (DO) return DO = eM(MO, DO) || DO, aM(oM.definitions, MO, DO) || aM(SM.styles, MO, DO)
    }
    var oM = new qM,
      vM = {
        i2svg: function() {
          var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return jO ? (mM("beforeI2svg", OO), FM("pseudoElements2svg", OO), FM("i2svg", OO)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var OO, DO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            MO = DO.autoReplaceSvgRoot;
          !1 === JD.autoReplaceSvg && (JD.autoReplaceSvg = !0), JD.observeMutations = !0, OO = function() {
            bM({
              autoReplaceSvgRoot: MO
            }), mM("watch", DO)
          }, jO && (uM ? setTimeout(OO, 0) : HM.push(OO))
        }
      },
      VM = {
        noAuto: function() {
          JD.autoReplaceSvg = !1, JD.observeMutations = !1, mM("noAuto")
        },
        config: JD,
        dom: vM,
        parse: {
          icon: function(OO) {
            if (null === OO) return null;
            if ("object" === gO(OO) && OO.prefix && OO.iconName) return {
              prefix: OO.prefix,
              iconName: eM(OO.prefix, OO.iconName) || OO.iconName
            };
            if (Array.isArray(OO) && 2 === OO.length) {
              var DO = 0 === OO[1].indexOf("fa-") ? OO[1].slice(3) : OO[1],
                MO = YM(OO[0]);
              return {
                prefix: MO,
                iconName: eM(MO, DO) || DO
              }
            }
            if ("string" === typeof OO && (OO.indexOf("".concat(JD.cssPrefix, "-")) > -1 || OO.match(WD))) {
              var TO = NM(OO.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: TO.prefix || iM(),
                iconName: eM(TO.prefix, TO.iconName) || TO.iconName
              }
            }
            if ("string" === typeof OO) {
              var SO = iM();
              return {
                prefix: SO,
                iconName: eM(SO, OO) || OO
              }
            }
          }
        },
        library: oM,
        findIconDefinition: tM,
        toHtml: kM
      },
      bM = function() {
        var OO = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          DO = void 0 === OO ? sO : OO;
        (Object.keys(SM.styles).length > 0 || JD.autoFetchSvg) && jO && JD.autoReplaceSvg && VM.dom.i2svg({
          node: DO
        })
      };

    function GM(OO, DO) {
      return Object.defineProperty(OO, "abstract", {
        get: DO
      }), Object.defineProperty(OO, "html", {
        get: function() {
          return OO.abstract.map((function(OO) {
            return kM(OO)
          }))
        }
      }), Object.defineProperty(OO, "node", {
        get: function() {
          if (jO) {
            var DO = sO.createElement("div");
            return DO.innerHTML = OO.html, DO.children
          }
        }
      }), OO
    }

    function nM(OO) {
      var DO = OO.icons,
        MO = DO.main,
        TO = DO.mask,
        SO = OO.prefix,
        HO = OO.iconName,
        IO = OO.transform,
        uO = OO.symbol,
        aO = OO.maskId,
        QO = OO.extra,
        LO = OO.watchable,
        gO = void 0 !== LO && LO,
        zO = TO.found ? TO : MO,
        EO = zO.width,
        PO = zO.height,
        xO = [JD.replacementClass, HO ? "".concat(JD.cssPrefix, "-").concat(HO) : ""].filter((function(OO) {
          return -1 === QO.classes.indexOf(OO)
        })).filter((function(OO) {
          return "" !== OO || !!OO
        })).concat(QO.classes).join(" "),
        XO = {
          children: [],
          attributes: kO(kO({}, QO.attributes), {}, {
            "data-prefix": SO,
            "data-icon": HO,
            class: xO,
            role: QO.attributes.role || "img",
            viewBox: "0 0 ".concat(EO, " ").concat(PO)
          })
        };
      (function(OO) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(DO) {
          return DO in OO
        }))
      })(QO.attributes) || QO.attributes["aria-hidden"] || (XO.attributes["aria-hidden"] = "true"), gO && (XO.attributes[xD] = "");
      var pO = kO(kO({}, XO), {}, {
          prefix: SO,
          iconName: HO,
          main: MO,
          mask: TO,
          maskId: aO,
          transform: IO,
          symbol: uO,
          styles: kO({}, QO.styles)
        }),
        wO = TO.found && MO.found ? FM("generateAbstractMask", pO) || {
          children: [],
          attributes: {}
        } : FM("generateAbstractIcon", pO) || {
          children: [],
          attributes: {}
        },
        CO = wO.children,
        ZO = wO.attributes;
      return pO.children = CO, pO.attributes = ZO, uO ? function(OO) {
        var DO = OO.prefix,
          MO = OO.iconName,
          TO = OO.children,
          SO = OO.attributes,
          HO = OO.symbol,
          IO = !0 === HO ? "".concat(DO, "-").concat(JD.cssPrefix, "-").concat(MO) : HO;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: kO(kO({}, SO), {}, {
              id: IO
            }),
            children: TO
          }]
        }]
      }(pO) : function(OO) {
        var DO = OO.children,
          MO = OO.main,
          TO = OO.mask,
          SO = OO.attributes,
          HO = OO.styles,
          IO = OO.transform;
        if (GD(IO) && MO.found && !TO.found) {
          var uO = {
            x: MO.width / MO.height / 2,
            y: .5
          };
          SO.style = bD(kO(kO({}, HO), {}, {
            "transform-origin": "".concat(uO.x + IO.x / 16, "em ").concat(uO.y + IO.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: SO,
          children: DO
        }]
      }(pO)
    }

    function OT(OO) {
      var DO = OO.content,
        MO = OO.width,
        TO = OO.height,
        SO = OO.transform,
        HO = OO.extra,
        IO = OO.watchable,
        uO = void 0 !== IO && IO,
        aO = kO(kO({}, HO.attributes), {}, {
          class: HO.classes.join(" ")
        });
      uO && (aO[xD] = "");
      var QO = kO({}, HO.styles);
      GD(SO) && (QO.transform = function(OO) {
        var DO = OO.transform,
          MO = OO.width,
          TO = void 0 === MO ? 16 : MO,
          SO = OO.height,
          HO = void 0 === SO ? 16 : SO,
          IO = OO.startCentered,
          uO = void 0 !== IO && IO,
          kO = "";
        return kO += uO && eO ? "translate(".concat(DO.x / mD - TO / 2, "em, ").concat(DO.y / mD - HO / 2, "em) ") : uO ? "translate(calc(-50% + ".concat(DO.x / mD, "em), calc(-50% + ").concat(DO.y / mD, "em)) ") : "translate(".concat(DO.x / mD, "em, ").concat(DO.y / mD, "em) "), kO += "scale(".concat(DO.size / mD * (DO.flipX ? -1 : 1), ", ").concat(DO.size / mD * (DO.flipY ? -1 : 1), ") "), kO + "rotate(".concat(DO.rotate, "deg) ")
      }({
        transform: SO,
        startCentered: !0,
        width: MO,
        height: TO
      }), QO["-webkit-transform"] = QO.transform);
      var LO = bD(QO);
      LO.length > 0 && (aO.style = LO);
      var gO = [];
      return gO.push({
        tag: "span",
        attributes: aO,
        children: [DO]
      }), gO
    }
    var DT = SM.styles;

    function MT(OO) {
      var DO = OO[0],
        MO = OO[1],
        TO = aO(OO.slice(4), 1)[0];
      return {
        found: !0,
        width: DO,
        height: MO,
        icon: Array.isArray(TO) ? {
          tag: "g",
          attributes: {
            class: "".concat(JD.cssPrefix, "-").concat(dD.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(JD.cssPrefix, "-").concat(dD.SECONDARY),
              fill: "currentColor",
              d: TO[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(JD.cssPrefix, "-").concat(dD.PRIMARY),
              fill: "currentColor",
              d: TO[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: TO
          }
        }
      }
    }
    var TT = {
      found: !1,
      width: 512,
      height: 512
    };

    function ST(OO, DO) {
      var MO = DO;
      return "fa" === DO && null !== JD.styleDefault && (DO = iM()), new Promise((function(TO, SO) {
        if ("fa" === MO) {
          var HO = yM(OO) || {};
          OO = HO.iconName || OO, DO = HO.prefix || DO
        }
        if (OO && DO && DT[DO] && DT[DO][OO]) return TO(MT(DT[DO][OO]));
        ! function(OO, DO) {
          UD || JD.showMissingIcons || !OO || console.error('Icon with name "'.concat(OO, '" and prefix "').concat(DO, '" is missing.'))
        }(OO, DO), TO(kO(kO({}, TT), {}, {
          icon: JD.showMissingIcons && OO && FM("missingIconAbstract") || {}
        }))
      }))
    }
    var HT = function() {},
      IT = JD.measurePerformance && RO && RO.mark && RO.measure ? RO : {
        mark: HT,
        measure: HT
      },
      uT = 'FA "7.2.0"',
      kT = function(OO) {
        IT.mark("".concat(uT, " ").concat(OO, " ends")), IT.measure("".concat(uT, " ").concat(OO), "".concat(uT, " ").concat(OO, " begins"), "".concat(uT, " ").concat(OO, " ends"))
      },
      aT = function(OO) {
        return IT.mark("".concat(uT, " ").concat(OO, " begins")),
          function() {
            return kT(OO)
          }
      },
      QT = function() {};

    function LT(OO) {
      return "string" === typeof(OO.getAttribute ? OO.getAttribute(xD) : null)
    }

    function gT(OO) {
      return sO.createElementNS("http://www.w3.org/2000/svg", OO)
    }

    function zT(OO) {
      return sO.createElement(OO)
    }

    function ET(OO) {
      var DO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        MO = void 0 === DO ? "svg" === OO.tag ? gT : zT : DO;
      if ("string" === typeof OO) return sO.createTextNode(OO);
      var TO = MO(OO.tag);
      return Object.keys(OO.attributes || []).forEach((function(DO) {
        TO.setAttribute(DO, OO.attributes[DO])
      })), (OO.children || []).forEach((function(OO) {
        TO.appendChild(ET(OO, {
          ceFn: MO
        }))
      })), TO
    }
    var PT = {
      replace: function(OO) {
        var DO = OO[0];
        if (DO.parentNode)
          if (OO[1].forEach((function(OO) {
              DO.parentNode.insertBefore(ET(OO), DO)
            })), null === DO.getAttribute(xD) && JD.keepOriginalSource) {
            var MO = sO.createComment(function(OO) {
              var DO = " ".concat(OO.outerHTML, " ");
              return "".concat(DO, "Font Awesome fontawesome.com ")
            }(DO));
            DO.parentNode.replaceChild(MO, DO)
          } else DO.remove()
      },
      nest: function(OO) {
        var DO = OO[0],
          MO = OO[1];
        if (~vD(DO).indexOf(JD.replacementClass)) return PT.replace(OO);
        var TO = new RegExp("".concat(JD.cssPrefix, "-.*"));
        if (delete MO[0].attributes.id, MO[0].attributes.class) {
          var SO = MO[0].attributes.class.split(" ").reduce((function(OO, DO) {
            return DO === JD.replacementClass || DO.match(TO) ? OO.toSvg.push(DO) : OO.toNode.push(DO), OO
          }), {
            toNode: [],
            toSvg: []
          });
          MO[0].attributes.class = SO.toSvg.join(" "), 0 === SO.toNode.length ? DO.removeAttribute("class") : DO.setAttribute("class", SO.toNode.join(" "))
        }
        var HO = MO.map((function(OO) {
          return kM(OO)
        })).join("\n");
        DO.setAttribute(xD, ""), DO.innerHTML = HO
      }
    };

    function xT(OO) {
      OO()
    }

    function XT(OO, DO) {
      var MO = "function" === typeof DO ? DO : QT;
      if (0 === OO.length) MO();
      else {
        var TO = xT;
        "async" === JD.mutateApproach && (TO = UO.requestAnimationFrame || xT), TO((function() {
          var DO = !0 === JD.autoReplaceSvg ? PT.replace : PT[JD.autoReplaceSvg] || PT.replace,
            TO = aT("mutate");
          OO.map(DO), TO(), MO()
        }))
      }
    }
    var pT = !1;

    function wT() {
      pT = !0
    }

    function CT() {
      pT = !1
    }
    var ZT = null;

    function KT(OO) {
      if (AO && JD.observeMutations) {
        var DO = OO.treeCallback,
          MO = void 0 === DO ? QT : DO,
          TO = OO.nodeCallback,
          SO = void 0 === TO ? QT : TO,
          HO = OO.pseudoElementsCallback,
          IO = void 0 === HO ? QT : HO,
          uO = OO.observeMutationsRoot,
          kO = void 0 === uO ? sO : uO;
        ZT = new AO((function(OO) {
          if (!pT) {
            var DO = iM();
            oD(OO).forEach((function(OO) {
              if ("childList" === OO.type && OO.addedNodes.length > 0 && !LT(OO.addedNodes[0]) && (JD.searchPseudoElements && IO(OO.target), MO(OO.target)), "attributes" === OO.type && OO.target.parentNode && JD.searchPseudoElements && IO([OO.target], !0), "attributes" === OO.type && LT(OO.target) && ~lD.indexOf(OO.attributeName))
                if ("class" === OO.attributeName && function(OO) {
                    var DO = OO.getAttribute ? OO.getAttribute(pD) : null,
                      MO = OO.getAttribute ? OO.getAttribute(wD) : null;
                    return DO && MO
                  }(OO.target)) {
                  var TO = NM(vD(OO.target)),
                    HO = TO.prefix,
                    uO = TO.iconName;
                  OO.target.setAttribute(pD, HO || DO), uO && OO.target.setAttribute(wD, uO)
                } else(kO = OO.target) && kO.classList && kO.classList.contains && kO.classList.contains(JD.replacementClass) && SO(OO.target);
              var kO
            }))
          }
        })), jO && ZT.observe(kO, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function UT(OO) {
      var DO, MO, TO = OO.getAttribute("data-prefix"),
        SO = OO.getAttribute("data-icon"),
        HO = void 0 !== OO.innerText ? OO.innerText.trim() : "",
        IO = NM(vD(OO));
      return IO.prefix || (IO.prefix = iM()), TO && SO && (IO.prefix = TO, IO.iconName = SO), IO.iconName && IO.prefix || (IO.prefix && HO.length > 0 && (IO.iconName = (DO = IO.prefix, MO = OO.innerText, (CM[DO] || {})[MO] || jM(IO.prefix, LM(OO.innerText)))), !IO.iconName && JD.autoFetchSvg && OO.firstChild && OO.firstChild.nodeType === Node.TEXT_NODE && (IO.iconName = OO.firstChild.data)), IO
    }

    function sT(OO) {
      var DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        MO = UT(OO),
        TO = MO.iconName,
        SO = MO.prefix,
        HO = MO.rest,
        IO = function(OO) {
          return oD(OO.attributes).reduce((function(OO, DO) {
            return "class" !== OO.name && "style" !== OO.name && (OO[DO.name] = DO.value), OO
          }), {})
        }(OO),
        uO = BM("parseNodeAttributes", {}, OO),
        aO = DO.styleParser ? function(OO) {
          var DO = OO.getAttribute("style"),
            MO = [];
          return DO && (MO = DO.split(";").reduce((function(OO, DO) {
            var MO = DO.split(":"),
              TO = MO[0],
              SO = MO.slice(1);
            return TO && SO.length > 0 && (OO[TO] = SO.join(":").trim()), OO
          }), {})), MO
        }(OO) : [];
      return kO({
        iconName: TO,
        prefix: SO,
        transform: FD,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: HO,
          styles: aO,
          attributes: IO
        }
      }, uO)
    }
    var AT = SM.styles;

    function RT(OO) {
      var DO = "nest" === JD.autoReplaceSvg ? sT(OO, {
        styleParser: !1
      }) : sT(OO);
      return ~DO.extra.classes.indexOf(fD) ? FM("generateLayersText", OO, DO) : FM("generateSvgReplacementMutation", OO, DO)
    }

    function jT(OO) {
      var DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!jO) return Promise.resolve();
      var MO = sO.documentElement.classList,
        TO = function(OO) {
          return MO.add("".concat(CD, "-").concat(OO))
        },
        SO = function(OO) {
          return MO.remove("".concat(CD, "-").concat(OO))
        },
        HO = JD.autoFetchSvg ? [].concat(QO(OD), QO(QD)) : iO.concat(Object.keys(AT));
      HO.includes("fa") || HO.push("fa");
      var IO = [".".concat(fD, ":not([").concat(xD, "])")].concat(HO.map((function(OO) {
        return ".".concat(OO, ":not([").concat(xD, "])")
      }))).join(", ");
      if (0 === IO.length) return Promise.resolve();
      var uO = [];
      try {
        uO = oD(OO.querySelectorAll(IO))
      } catch (LO) {}
      if (!(uO.length > 0)) return Promise.resolve();
      TO("pending"), SO("complete");
      var kO = aT("onTree"),
        aO = uO.reduce((function(OO, DO) {
          try {
            var MO = RT(DO);
            MO && OO.push(MO)
          } catch (LO) {
            UD || "MissingIcon" === LO.name && console.error(LO)
          }
          return OO
        }), []);
      return new Promise((function(OO, MO) {
        Promise.all(aO).then((function(MO) {
          XT(MO, (function() {
            TO("active"), TO("complete"), SO("pending"), "function" === typeof DO && DO(), kO(), OO()
          }))
        })).catch((function(OO) {
          kO(), MO(OO)
        }))
      }))
    }

    function eT(OO) {
      var DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      RT(OO).then((function(OO) {
        OO && XT([OO], DO)
      }))
    }
    var yT = function(OO) {
        var DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          MO = DO.transform,
          TO = void 0 === MO ? FD : MO,
          SO = DO.symbol,
          HO = void 0 !== SO && SO,
          IO = DO.mask,
          uO = void 0 === IO ? null : IO,
          aO = DO.maskId,
          QO = void 0 === aO ? null : aO,
          LO = DO.classes,
          gO = void 0 === LO ? [] : LO,
          zO = DO.attributes,
          EO = void 0 === zO ? {} : zO,
          PO = DO.styles,
          xO = void 0 === PO ? {} : PO;
        if (OO) {
          var XO = OO.prefix,
            pO = OO.iconName,
            wO = OO.icon;
          return GM(kO({
            type: "icon"
          }, OO), (function() {
            return mM("beforeDOMElementCreation", {
              iconDefinition: OO,
              params: DO
            }), nM({
              icons: {
                main: MT(wO),
                mask: uO ? MT(uO.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: XO,
              iconName: pO,
              transform: kO(kO({}, FD), TO),
              symbol: HO,
              maskId: QO,
              extra: {
                attributes: EO,
                styles: xO,
                classes: gO
              }
            })
          }))
        }
      },
      iT = {
        mixout: function() {
          return {
            icon: (OO = yT, function(DO) {
              var MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                TO = (DO || {}).icon ? DO : tM(DO || {}),
                SO = MO.mask;
              return SO && (SO = (SO || {}).icon ? SO : tM(SO || {})), OO(TO, kO(kO({}, MO), {}, {
                mask: SO
              }))
            })
          };
          var OO
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(OO) {
              return OO.treeCallback = jT, OO.nodeCallback = eT, OO
            }
          }
        },
        provides: function(OO) {
          OO.i2svg = function(OO) {
            var DO = OO.node,
              MO = void 0 === DO ? sO : DO,
              TO = OO.callback;
            return jT(MO, void 0 === TO ? function() {} : TO)
          }, OO.generateSvgReplacementMutation = function(OO, DO) {
            var MO = DO.iconName,
              TO = DO.prefix,
              SO = DO.transform,
              HO = DO.symbol,
              IO = DO.mask,
              uO = DO.maskId,
              kO = DO.extra;
            return new Promise((function(DO, QO) {
              Promise.all([ST(MO, TO), IO.iconName ? ST(IO.iconName, IO.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(IO) {
                var QO = aO(IO, 2),
                  LO = QO[0],
                  gO = QO[1];
                DO([OO, nM({
                  icons: {
                    main: LO,
                    mask: gO
                  },
                  prefix: TO,
                  iconName: MO,
                  transform: SO,
                  symbol: HO,
                  maskId: uO,
                  extra: kO,
                  watchable: !0
                })])
              })).catch(QO)
            }))
          }, OO.generateAbstractIcon = function(OO) {
            var DO, MO = OO.children,
              TO = OO.attributes,
              SO = OO.main,
              HO = OO.transform,
              IO = bD(OO.styles);
            return IO.length > 0 && (TO.style = IO), GD(HO) && (DO = FM("generateAbstractTransformGrouping", {
              main: SO,
              transform: HO,
              containerWidth: SO.width,
              iconWidth: SO.width
            })), MO.push(DO || SO.icon), {
              children: MO,
              attributes: TO
            }
          }
        }
      },
      YT = {
        mixout: function() {
          return {
            layer: function(OO) {
              var DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                MO = DO.classes,
                TO = void 0 === MO ? [] : MO;
              return GM({
                type: "layer"
              }, (function() {
                mM("beforeDOMElementCreation", {
                  assembler: OO,
                  params: DO
                });
                var MO = [];
                return OO((function(OO) {
                  Array.isArray(OO) ? OO.map((function(OO) {
                    MO = MO.concat(OO.abstract)
                  })) : MO = MO.concat(OO.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(JD.cssPrefix, "-layers")].concat(QO(TO)).join(" ")
                  },
                  children: MO
                }]
              }))
            }
          }
        }
      },
      WT = {
        mixout: function() {
          return {
            counter: function(OO) {
              var DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                MO = DO.title,
                TO = void 0 === MO ? null : MO,
                SO = DO.classes,
                HO = void 0 === SO ? [] : SO,
                IO = DO.attributes,
                uO = void 0 === IO ? {} : IO,
                aO = DO.styles,
                LO = void 0 === aO ? {} : aO;
              return GM({
                type: "counter",
                content: OO
              }, (function() {
                return mM("beforeDOMElementCreation", {
                    content: OO,
                    params: DO
                  }),
                  function(OO) {
                    var DO = OO.content,
                      MO = OO.extra,
                      TO = kO(kO({}, MO.attributes), {}, {
                        class: MO.classes.join(" ")
                      }),
                      SO = bD(MO.styles);
                    SO.length > 0 && (TO.style = SO);
                    var HO = [];
                    return HO.push({
                      tag: "span",
                      attributes: TO,
                      children: [DO]
                    }), HO
                  }({
                    content: OO.toString(),
                    title: TO,
                    extra: {
                      attributes: uO,
                      styles: LO,
                      classes: ["".concat(JD.cssPrefix, "-layers-counter")].concat(QO(HO))
                    }
                  })
              }))
            }
          }
        }
      },
      fT = {
        mixout: function() {
          return {
            text: function(OO) {
              var DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                MO = DO.transform,
                TO = void 0 === MO ? FD : MO,
                SO = DO.classes,
                HO = void 0 === SO ? [] : SO,
                IO = DO.attributes,
                uO = void 0 === IO ? {} : IO,
                aO = DO.styles,
                LO = void 0 === aO ? {} : aO;
              return GM({
                type: "text",
                content: OO
              }, (function() {
                return mM("beforeDOMElementCreation", {
                  content: OO,
                  params: DO
                }), OT({
                  content: OO,
                  transform: kO(kO({}, FD), TO),
                  extra: {
                    attributes: uO,
                    styles: LO,
                    classes: ["".concat(JD.cssPrefix, "-layers-text")].concat(QO(HO))
                  }
                })
              }))
            }
          }
        },
        provides: function(OO) {
          OO.generateLayersText = function(OO, DO) {
            var MO = DO.transform,
              TO = DO.extra,
              SO = null,
              HO = null;
            if (eO) {
              var IO = parseInt(getComputedStyle(OO).fontSize, 10),
                uO = OO.getBoundingClientRect();
              SO = uO.width / IO, HO = uO.height / IO
            }
            return Promise.resolve([OO, OT({
              content: OO.innerHTML,
              width: SO,
              height: HO,
              transform: MO,
              extra: TO,
              watchable: !0
            })])
          }
        }
      },
      NT = new RegExp('"', "ug"),
      lT = [1105920, 1112319],
      dT = kO(kO(kO(kO({}, {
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
      qT = Object.keys(dT).reduce((function(OO, DO) {
        return OO[DO.toLowerCase()] = dT[DO], OO
      }), {}),
      hT = Object.keys(qT).reduce((function(OO, DO) {
        var MO = qT[DO];
        return OO[DO] = MO[900] || QO(Object.entries(MO))[0][1], OO
      }), {});

    function rT(OO, DO) {
      var MO = "".concat("data-fa-pseudo-element-pending").concat(DO.replace(":", "-"));
      return new Promise((function(TO, SO) {
        if (null !== OO.getAttribute(MO)) return TO();
        var HO = oD(OO.children).filter((function(OO) {
            return OO.getAttribute(XD) === DO
          }))[0],
          IO = UO.getComputedStyle(OO, DO),
          uO = IO.getPropertyValue("font-family"),
          aO = uO.match(ND),
          LO = IO.getPropertyValue("font-weight"),
          gO = IO.getPropertyValue("content");
        if (HO && !aO) return OO.removeChild(HO), TO();
        if (aO && "none" !== gO && "" !== gO) {
          var zO = IO.getPropertyValue("content"),
            EO = function(OO, DO) {
              var MO = OO.replace(/^['"]|['"]$/g, "").toLowerCase(),
                TO = parseInt(DO),
                SO = isNaN(TO) ? "normal" : TO;
              return (qT[MO] || {})[SO] || hT[MO]
            }(uO, LO),
            PO = function(OO) {
              return LM(QO(OO.replace(NT, ""))[0] || "")
            }(zO),
            xO = aO[0].startsWith("FontAwesome"),
            XO = function(OO) {
              var DO = OO.getPropertyValue("font-feature-settings").includes("ss01"),
                MO = OO.getPropertyValue("content").replace(NT, ""),
                TO = MO.codePointAt(0),
                SO = TO >= lT[0] && TO <= lT[1],
                HO = 2 === MO.length && MO[0] === MO[1];
              return SO || HO || DO
            }(IO),
            pO = jM(EO, PO),
            wO = pO;
          if (xO) {
            var CO = function(OO) {
              var DO = KM[OO],
                MO = jM("fas", OO);
              return DO || (MO ? {
                prefix: "fas",
                iconName: MO
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(PO);
            CO.iconName && CO.prefix && (pO = CO.iconName, EO = CO.prefix)
          }
          if (!pO || XO || HO && HO.getAttribute(pD) === EO && HO.getAttribute(wD) === wO) TO();
          else {
            OO.setAttribute(MO, wO), HO && OO.removeChild(HO);
            var ZO = {
                iconName: null,
                prefix: null,
                transform: FD,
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
              KO = ZO.extra;
            KO.attributes[XD] = DO, ST(pO, EO).then((function(SO) {
              var HO = nM(kO(kO({}, ZO), {}, {
                  icons: {
                    main: SO,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: EO,
                  iconName: wO,
                  extra: KO,
                  watchable: !0
                })),
                IO = sO.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === DO ? OO.insertBefore(IO, OO.firstChild) : OO.appendChild(IO), IO.outerHTML = HO.map((function(OO) {
                return kM(OO)
              })).join("\n"), OO.removeAttribute(MO), TO()
            })).catch(SO)
          }
        } else TO()
      }))
    }

    function cT(OO) {
      return Promise.all([rT(OO, "::before"), rT(OO, "::after")])
    }

    function JT(OO) {
      return OO.parentNode !== document.head && !~ZD.indexOf(OO.tagName.toUpperCase()) && !OO.getAttribute(XD) && (!OO.parentNode || "svg" !== OO.parentNode.tagName)
    }
    var BT = function(OO) {
        return !!OO && KD.some((function(DO) {
          return OO.includes(DO)
        }))
      },
      mT = function(OO) {
        if (!OO) return [];
        var DO = new Set,
          MO = OO.split(/,(?![^()]*\))/).map((function(OO) {
            return OO.trim()
          }));
        MO = MO.flatMap((function(OO) {
          return OO.includes("(") ? OO : OO.split(",").map((function(OO) {
            return OO.trim()
          }))
        }));
        var TO, SO = HO(MO);
        try {
          for (SO.s(); !(TO = SO.n()).done;) {
            var IO = TO.value;
            if (BT(IO)) {
              var uO = KD.reduce((function(OO, DO) {
                return OO.replace(DO, "")
              }), IO);
              "" !== uO && "*" !== uO && DO.add(uO)
            }
          }
        } catch (kO) {
          SO.e(kO)
        } finally {
          SO.f()
        }
        return DO
      };

    function FT(OO) {
      if (jO) {
        var DO;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) DO = OO;
        else if (JD.searchPseudoElementsFullScan) DO = OO.querySelectorAll("*");
        else {
          var MO, TO = new Set,
            SO = HO(document.styleSheets);
          try {
            for (SO.s(); !(MO = SO.n()).done;) {
              var IO = MO.value;
              try {
                var uO, kO = HO(IO.cssRules);
                try {
                  for (kO.s(); !(uO = kO.n()).done;) {
                    var aO, QO = uO.value,
                      LO = HO(mT(QO.selectorText));
                    try {
                      for (LO.s(); !(aO = LO.n()).done;) {
                        var gO = aO.value;
                        TO.add(gO)
                      }
                    } catch (EO) {
                      LO.e(EO)
                    } finally {
                      LO.f()
                    }
                  }
                } catch (EO) {
                  kO.e(EO)
                } finally {
                  kO.f()
                }
              } catch (PO) {
                JD.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(IO.href, " (").concat(PO.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (EO) {
            SO.e(EO)
          } finally {
            SO.f()
          }
          if (!TO.size) return;
          var zO = Array.from(TO).join(", ");
          try {
            DO = OO.querySelectorAll(zO)
          } catch (xO) {}
        }
        return new Promise((function(OO, MO) {
          var TO = oD(DO).filter(JT).map(cT),
            SO = aT("searchPseudoElements");
          wT(), Promise.all(TO).then((function() {
            SO(), CT(), OO()
          })).catch((function() {
            SO(), CT(), MO()
          }))
        }))
      }
    }
    var tT = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(OO) {
              return OO.pseudoElementsCallback = FT, OO
            }
          }
        },
        provides: function(OO) {
          OO.pseudoElements2svg = function(OO) {
            var DO = OO.node,
              MO = void 0 === DO ? sO : DO;
            JD.searchPseudoElements && FT(MO)
          }
        }
      },
      oT = !1,
      vT = function(OO) {
        return OO.toLowerCase().split(" ").reduce((function(OO, DO) {
          var MO = DO.toLowerCase().split("-"),
            TO = MO[0],
            SO = MO.slice(1).join("-");
          if (TO && "h" === SO) return OO.flipX = !0, OO;
          if (TO && "v" === SO) return OO.flipY = !0, OO;
          if (SO = parseFloat(SO), isNaN(SO)) return OO;
          switch (TO) {
            case "grow":
              OO.size = OO.size + SO;
              break;
            case "shrink":
              OO.size = OO.size - SO;
              break;
            case "left":
              OO.x = OO.x - SO;
              break;
            case "right":
              OO.x = OO.x + SO;
              break;
            case "up":
              OO.y = OO.y - SO;
              break;
            case "down":
              OO.y = OO.y + SO;
              break;
            case "rotate":
              OO.rotate = OO.rotate + SO
          }
          return OO
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      VT = {
        mixout: function() {
          return {
            parse: {
              transform: function(OO) {
                return vT(OO)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(OO, DO) {
              var MO = DO.getAttribute("data-fa-transform");
              return MO && (OO.transform = vT(MO)), OO
            }
          }
        },
        provides: function(OO) {
          OO.generateAbstractTransformGrouping = function(OO) {
            var DO = OO.main,
              MO = OO.transform,
              TO = OO.containerWidth,
              SO = OO.iconWidth,
              HO = {
                transform: "translate(".concat(TO / 2, " 256)")
              },
              IO = "translate(".concat(32 * MO.x, ", ").concat(32 * MO.y, ") "),
              uO = "scale(".concat(MO.size / 16 * (MO.flipX ? -1 : 1), ", ").concat(MO.size / 16 * (MO.flipY ? -1 : 1), ") "),
              aO = "rotate(".concat(MO.rotate, " 0 0)"),
              QO = {
                outer: HO,
                inner: {
                  transform: "".concat(IO, " ").concat(uO, " ").concat(aO)
                },
                path: {
                  transform: "translate(".concat(SO / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: kO({}, QO.outer),
              children: [{
                tag: "g",
                attributes: kO({}, QO.inner),
                children: [{
                  tag: DO.icon.tag,
                  children: DO.icon.children,
                  attributes: kO(kO({}, DO.icon.attributes), QO.path)
                }]
              }]
            }
          }
        }
      },
      bT = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function GT(OO) {
      var DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return OO.attributes && (OO.attributes.fill || DO) && (OO.attributes.fill = "black"), OO
    }
    var nT = {
        hooks: function() {
          return {
            parseNodeAttributes: function(OO, DO) {
              var MO = DO.getAttribute("data-fa-mask"),
                TO = MO ? NM(MO.split(" ").map((function(OO) {
                  return OO.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return TO.prefix || (TO.prefix = iM()), OO.mask = TO, OO.maskId = DO.getAttribute("data-fa-mask-id"), OO
            }
          }
        },
        provides: function(OO) {
          OO.generateAbstractMask = function(OO) {
            var DO, MO = OO.children,
              TO = OO.attributes,
              SO = OO.main,
              HO = OO.mask,
              IO = OO.maskId,
              uO = OO.transform,
              aO = SO.width,
              QO = SO.icon,
              LO = HO.width,
              gO = HO.icon,
              zO = function(OO) {
                var DO = OO.transform,
                  MO = OO.containerWidth,
                  TO = OO.iconWidth,
                  SO = {
                    transform: "translate(".concat(MO / 2, " 256)")
                  },
                  HO = "translate(".concat(32 * DO.x, ", ").concat(32 * DO.y, ") "),
                  IO = "scale(".concat(DO.size / 16 * (DO.flipX ? -1 : 1), ", ").concat(DO.size / 16 * (DO.flipY ? -1 : 1), ") "),
                  uO = "rotate(".concat(DO.rotate, " 0 0)");
                return {
                  outer: SO,
                  inner: {
                    transform: "".concat(HO, " ").concat(IO, " ").concat(uO)
                  },
                  path: {
                    transform: "translate(".concat(TO / 2 * -1, " -256)")
                  }
                }
              }({
                transform: uO,
                containerWidth: LO,
                iconWidth: aO
              }),
              EO = {
                tag: "rect",
                attributes: kO(kO({}, bT), {}, {
                  fill: "white"
                })
              },
              PO = QO.children ? {
                children: QO.children.map(GT)
              } : {},
              xO = {
                tag: "g",
                attributes: kO({}, zO.inner),
                children: [GT(kO({
                  tag: QO.tag,
                  attributes: kO(kO({}, QO.attributes), zO.path)
                }, PO))]
              },
              XO = {
                tag: "g",
                attributes: kO({}, zO.outer),
                children: [xO]
              },
              pO = "mask-".concat(IO || tD()),
              wO = "clip-".concat(IO || tD()),
              CO = {
                tag: "mask",
                attributes: kO(kO({}, bT), {}, {
                  id: pO,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [EO, XO]
              },
              ZO = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: wO
                  },
                  children: (DO = gO, "g" === DO.tag ? DO.children : [DO])
                }, CO]
              };
            return MO.push(ZO, {
              tag: "rect",
              attributes: kO({
                fill: "currentColor",
                "clip-path": "url(#".concat(wO, ")"),
                mask: "url(#".concat(pO, ")")
              }, bT)
            }), {
              children: MO,
              attributes: TO
            }
          }
        }
      },
      OS = {
        provides: function(OO) {
          var DO = !1;
          UO.matchMedia && (DO = UO.matchMedia("(prefers-reduced-motion: reduce)").matches), OO.missingIconAbstract = function() {
            var OO = [],
              MO = {
                fill: "currentColor"
              },
              TO = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            OO.push({
              tag: "path",
              attributes: kO(kO({}, MO), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var SO = kO(kO({}, TO), {}, {
                attributeName: "opacity"
              }),
              HO = {
                tag: "circle",
                attributes: kO(kO({}, MO), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return DO || HO.children.push({
              tag: "animate",
              attributes: kO(kO({}, TO), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: kO(kO({}, SO), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), OO.push(HO), OO.push({
              tag: "path",
              attributes: kO(kO({}, MO), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: DO ? [] : [{
                tag: "animate",
                attributes: kO(kO({}, SO), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), DO || OO.push({
              tag: "path",
              attributes: kO(kO({}, MO), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: kO(kO({}, SO), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: OO
            }
          }
        }
      };
    ! function(OO, DO) {
      var MO = DO.mixoutsTo;
      hM = OO, rM = {}, Object.keys(cM).forEach((function(OO) {
        -1 === JM.indexOf(OO) && delete cM[OO]
      })), hM.forEach((function(OO) {
        var DO = OO.mixout ? OO.mixout() : {};
        if (Object.keys(DO).forEach((function(OO) {
            "function" === typeof DO[OO] && (MO[OO] = DO[OO]), "object" === gO(DO[OO]) && Object.keys(DO[OO]).forEach((function(TO) {
              MO[OO] || (MO[OO] = {}), MO[OO][TO] = DO[OO][TO]
            }))
          })), OO.hooks) {
          var TO = OO.hooks();
          Object.keys(TO).forEach((function(OO) {
            rM[OO] || (rM[OO] = []), rM[OO].push(TO[OO])
          }))
        }
        OO.provides && OO.provides(cM)
      }))
    }([MM, iT, YT, WT, fT, tT, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              wT(), oT = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            KT(BM("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            ZT && ZT.disconnect()
          },
          watch: function(OO) {
            var DO = OO.observeMutationsRoot;
            oT ? CT() : KT(BM("mutationObserverCallbacks", {
              observeMutationsRoot: DO
            }))
          }
        }
      }
    }, VT, nT, OS, {
      hooks: function() {
        return {
          parseNodeAttributes: function(OO, DO) {
            var MO = DO.getAttribute("data-fa-symbol"),
              TO = null !== MO && ("" === MO || MO);
            return OO.symbol = TO, OO
          }
        }
      }
    }], {
      mixoutsTo: VM
    });
    var DS = VM.noAuto,
      MS = VM.config,
      TS = VM.library,
      SS = VM.dom,
      HS = VM.parse,
      IS = VM.findIconDefinition,
      uS = VM.toHtml,
      kS = VM.icon,
      aS = VM.layer,
      QS = VM.text,
      LS = VM.counter
  },
  10259: OO => {
    OO.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);