/*! For license information please see e4gpbt.fa-renderer.b40dce85.chunk.js.LICENSE.txt */
export const id = 41;
export const ids = [41];
export const modules = {
  8248: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      FontAwesomeIcon: () => EV
    });
    var tV = PV(8245),
      pV = PV(6410),
      fV = PV.n(pV),
      IV = PV(70);

    function SV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function gV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != typeof VV || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != typeof tV) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == typeof XV ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function jV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function ZV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? jV(Object(PV), !0).forEach((function(XV) {
          gV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : jV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function cV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || LV(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return SV(VV)
      }(VV) || function(VV) {
        if ("undefined" != typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || LV(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kV(VV) {
      return kV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, kV(VV)
    }

    function LV(VV, XV) {
      if (VV) {
        if ("string" == typeof VV) return SV(VV, XV);
        var PV = {}.toString.call(VV).slice(8, -1);
        return "Object" === PV && VV.constructor && (PV = VV.constructor.name), "Map" === PV || "Set" === PV ? Array.from(VV) : "Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV) ? SV(VV, XV) : void 0
      }
    }
    var TV;
    try {
      var wV = PV(8252);
      TV = wV.version
    } catch (FV) {
      TV = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function nV(VV) {
      var XV = VV.beat,
        PV = VV.fade,
        tV = VV.beatFade,
        pV = VV.bounce,
        fV = VV.shake,
        IV = VV.flash,
        SV = VV.spin,
        jV = VV.spinPulse,
        ZV = VV.spinReverse,
        bV = VV.pulse,
        kV = VV.fixedWidth,
        LV = VV.inverse,
        wV = VV.border,
        nV = VV.listItem,
        eV = VV.flip,
        sV = VV.size,
        YV = VV.rotation,
        UV = VV.pull,
        CV = VV.swapOpacity,
        lV = VV.rotateBy,
        EV = VV.widthAuto,
        OV = function(VV, XV) {
          for (var PV = cV(VV.split("-"), 2), tV = PV[0], pV = PV[1], fV = cV(XV.split("-"), 2), IV = fV[0], SV = fV[1], gV = tV.split("."), jV = IV.split("."), ZV = 0; ZV < Math.max(gV.length, jV.length); ZV++) {
            var bV = gV[ZV] || "0",
              kV = jV[ZV] || "0",
              LV = parseInt(bV, 10),
              TV = parseInt(kV, 10);
            if (LV !== TV) return LV > TV
          }
          for (var wV = 0; wV < Math.max(gV.length, jV.length); wV++) {
            var nV = gV[wV] || "0",
              eV = jV[wV] || "0";
            if (nV !== eV && nV.length !== eV.length) return nV.length < eV.length
          }
          return !(pV && !SV)
        }(TV, "7.0.0"),
        FV = gV(gV(gV(gV(gV(gV({
          "fa-beat": XV,
          "fa-fade": PV,
          "fa-beat-fade": tV,
          "fa-bounce": pV,
          "fa-shake": fV,
          "fa-flash": IV,
          "fa-spin": SV,
          "fa-spin-reverse": ZV,
          "fa-spin-pulse": jV,
          "fa-pulse": bV,
          "fa-fw": kV,
          "fa-inverse": LV,
          "fa-border": wV,
          "fa-li": nV,
          "fa-flip": !0 === eV,
          "fa-flip-horizontal": "horizontal" === eV || "both" === eV,
          "fa-flip-vertical": "vertical" === eV || "both" === eV
        }, "fa-".concat(sV), "undefined" !== typeof sV && null !== sV), "fa-rotate-".concat(YV), "undefined" !== typeof YV && null !== YV && 0 !== YV), "fa-pull-".concat(UV), "undefined" !== typeof UV && null !== UV), "fa-swap-opacity", CV), "fa-rotate-by", OV && lV), "fa-width-auto", OV && EV);
      return Object.keys(FV).map((function(VV) {
        return FV[VV] ? VV : null
      })).filter((function(VV) {
        return VV
      }))
    }

    function eV(VV) {
      return XV = VV, (XV -= 0) === XV ? VV : (VV = VV.replace(/[\-_\s]+(.)?/g, (function(VV, XV) {
        return XV ? XV.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + VV.substr(1);
      var XV
    }
    var sV = ["style"];
    var YV = !1;
    try {
      YV = !0
    } catch (FV) {}

    function UV(VV) {
      return VV && "object" === kV(VV) && VV.prefix && VV.iconName && VV.icon ? VV : tV.parse.icon ? tV.parse.icon(VV) : null === VV ? null : VV && "object" === kV(VV) && VV.prefix && VV.iconName ? VV : Array.isArray(VV) && 2 === VV.length ? {
        prefix: VV[0],
        iconName: VV[1]
      } : "string" === typeof VV ? {
        prefix: "fas",
        iconName: VV
      } : void 0
    }

    function CV(VV, XV) {
      return Array.isArray(XV) && XV.length > 0 || !Array.isArray(XV) && XV ? gV({}, VV, XV) : {}
    }
    var lV = {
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
      EV = IV.forwardRef((function(VV, XV) {
        var PV = ZV(ZV({}, lV), VV),
          pV = PV.icon,
          fV = PV.mask,
          IV = PV.symbol,
          SV = PV.className,
          gV = PV.title,
          jV = PV.titleId,
          cV = PV.maskId,
          kV = UV(pV),
          LV = CV("classes", [].concat(bV(nV(PV)), bV((SV || "").split(" ")))),
          TV = CV("transform", "string" === typeof PV.transform ? tV.parse.transform(PV.transform) : PV.transform),
          wV = CV("mask", UV(fV)),
          eV = (0, tV.icon)(kV, ZV(ZV(ZV(ZV({}, LV), TV), wV), {}, {
            symbol: IV,
            title: gV,
            titleId: jV,
            maskId: cV
          }));
        if (!eV) return function() {
          var VV;
          !YV && console && "function" === typeof console.error && (VV = console).error.apply(VV, arguments)
        }("Could not find icon", kV), null;
        var sV = eV.abstract,
          EV = {
            ref: XV
          };
        return Object.keys(PV).forEach((function(VV) {
          lV.hasOwnProperty(VV) || (EV[VV] = PV[VV])
        })), OV(sV[0], EV)
      }));
    EV.displayName = "FontAwesomeIcon", EV.propTypes = {
      beat: fV().bool,
      border: fV().bool,
      beatFade: fV().bool,
      bounce: fV().bool,
      className: fV().string,
      fade: fV().bool,
      flash: fV().bool,
      mask: fV().oneOfType([fV().object, fV().array, fV().string]),
      maskId: fV().string,
      fixedWidth: fV().bool,
      inverse: fV().bool,
      flip: fV().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: fV().oneOfType([fV().object, fV().array, fV().string]),
      listItem: fV().bool,
      pull: fV().oneOf(["right", "left"]),
      pulse: fV().bool,
      rotation: fV().oneOf([0, 90, 180, 270]),
      rotateBy: fV().bool,
      shake: fV().bool,
      size: fV().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: fV().bool,
      spinPulse: fV().bool,
      spinReverse: fV().bool,
      symbol: fV().oneOfType([fV().bool, fV().string]),
      title: fV().string,
      titleId: fV().string,
      transform: fV().oneOfType([fV().string, fV().object]),
      swapOpacity: fV().bool,
      widthAuto: fV().bool
    };
    var OV = function VV(XV, PV) {
      var tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof PV) return PV;
      var pV = (PV.children || []).map((function(PV) {
          return VV(XV, PV)
        })),
        fV = Object.keys(PV.attributes || {}).reduce((function(VV, XV) {
          var tV = PV.attributes[XV];
          switch (XV) {
            case "class":
              VV.attrs.className = tV, delete PV.attributes.class;
              break;
            case "style":
              VV.attrs.style = tV.split(";").map((function(VV) {
                return VV.trim()
              })).filter((function(VV) {
                return VV
              })).reduce((function(VV, XV) {
                var PV, tV = XV.indexOf(":"),
                  pV = eV(XV.slice(0, tV)),
                  fV = XV.slice(tV + 1).trim();
                return pV.startsWith("webkit") ? VV[(PV = pV, PV.charAt(0).toUpperCase() + PV.slice(1))] = fV : VV[pV] = fV, VV
              }), {});
              break;
            default:
              0 === XV.indexOf("aria-") || 0 === XV.indexOf("data-") ? VV.attrs[XV.toLowerCase()] = tV : VV.attrs[eV(XV)] = tV
          }
          return VV
        }), {
          attrs: {}
        }),
        IV = tV.style,
        SV = void 0 === IV ? {} : IV,
        gV = function(VV, XV) {
          if (null == VV) return {};
          var PV, tV, pV = function(VV, XV) {
            if (null == VV) return {};
            var PV = {};
            for (var tV in VV)
              if ({}.hasOwnProperty.call(VV, tV)) {
                if (-1 !== XV.indexOf(tV)) continue;
                PV[tV] = VV[tV]
              } return PV
          }(VV, XV);
          if (Object.getOwnPropertySymbols) {
            var fV = Object.getOwnPropertySymbols(VV);
            for (tV = 0; tV < fV.length; tV++) PV = fV[tV], -1 === XV.indexOf(PV) && {}.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
          }
          return pV
        }(tV, sV);
      return fV.attrs.style = ZV(ZV({}, fV.attrs.style), SV), XV.apply(void 0, [PV.tag, ZV(ZV({}, fV.attrs), gV)].concat(bV(pV)))
    }.bind(null, IV.createElement)
  },
  6412: (VV, XV, PV) => {
    var tV = PV(6420);

    function pV() {}

    function fV() {}
    fV.resetWarningCache = pV, VV.exports = function() {
      function VV(VV, XV, PV, pV, fV, IV) {
        if (IV !== tV) {
          var SV = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw SV.name = "Invariant Violation", SV
        }
      }

      function XV() {
        return VV
      }
      VV.isRequired = VV;
      var PV = {
        array: VV,
        bigint: VV,
        bool: VV,
        func: VV,
        number: VV,
        object: VV,
        string: VV,
        symbol: VV,
        any: VV,
        arrayOf: XV,
        element: VV,
        elementType: VV,
        instanceOf: XV,
        node: VV,
        objectOf: XV,
        oneOf: XV,
        oneOfType: XV,
        shape: XV,
        exact: XV,
        checkPropTypes: fV,
        resetWarningCache: pV
      };
      return PV.PropTypes = PV, PV
    }
  },
  6410: (VV, XV, PV) => {
    VV.exports = PV(6412)()
  },
  6420: VV => {
    VV.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8245: (VV, XV, PV) => {
    function tV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function pV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, cV(tV.key), tV)
      }
    }

    function fV(VV, XV) {
      var PV = "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
      if (!PV) {
        if (Array.isArray(VV) || (PV = kV(VV)) || XV && VV && "number" == typeof VV.length) {
          PV && (VV = PV);
          var tV = 0,
            pV = function() {};
          return {
            s: pV,
            n: function() {
              return tV >= VV.length ? {
                done: !0
              } : {
                done: !1,
                value: VV[tV++]
              }
            },
            e: function(VV) {
              throw VV
            },
            f: pV
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var fV, IV = !0,
        SV = !1;
      return {
        s: function() {
          PV = PV.call(VV)
        },
        n: function() {
          var VV = PV.next();
          return IV = VV.done, VV
        },
        e: function(VV) {
          SV = !0, fV = VV
        },
        f: function() {
          try {
            IV || null == PV.return || PV.return()
          } finally {
            if (SV) throw fV
          }
        }
      }
    }

    function IV(VV, XV, PV) {
      return (XV = cV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function SV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function gV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? SV(Object(PV), !0).forEach((function(XV) {
          IV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : SV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function jV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || kV(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return tV(VV)
      }(VV) || function(VV) {
        if ("undefined" != typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || kV(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cV(VV) {
      var XV = function(VV, XV) {
        if ("object" != typeof VV || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != typeof tV) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == typeof XV ? XV : XV + ""
    }

    function bV(VV) {
      return bV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, bV(VV)
    }

    function kV(VV, XV) {
      if (VV) {
        if ("string" == typeof VV) return tV(VV, XV);
        var PV = {}.toString.call(VV).slice(8, -1);
        return "Object" === PV && VV.constructor && (PV = VV.constructor.name), "Map" === PV || "Set" === PV ? Array.from(VV) : "Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV) ? tV(VV, XV) : void 0
      }
    }
    PV.r(XV), PV.d(XV, {
      api: () => yP,
      config: () => tp,
      counter: () => bp,
      dom: () => fp,
      findIconDefinition: () => Sp,
      icon: () => jp,
      layer: () => Zp,
      library: () => pp,
      noAuto: () => Pp,
      parse: () => Ip,
      text: () => cp,
      toHtml: () => gp
    });
    var LV = function() {},
      TV = {},
      wV = {},
      nV = null,
      eV = {
        mark: LV,
        measure: LV
      };
    try {
      "undefined" !== typeof window && (TV = window), "undefined" !== typeof document && (wV = document), "undefined" !== typeof MutationObserver && (nV = MutationObserver), "undefined" !== typeof performance && (eV = performance)
    } catch (GV) {}
    var sV, YV, UV = (TV.navigator || {}).userAgent,
      CV = void 0 === UV ? "" : UV,
      lV = TV,
      EV = wV,
      OV = nV,
      FV = eV,
      KV = (lV.document, !!EV.documentElement && !!EV.head && "function" === typeof EV.addEventListener && "function" === typeof EV.createElement),
      rV = ~CV.indexOf("MSIE") || ~CV.indexOf("Trident/"),
      WV = {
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
      dV = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      aV = "classic",
      iV = "duotone",
      zV = "sharp",
      uV = "sharp-duotone",
      vV = "chisel",
      DV = "etch",
      BV = "graphite",
      QV = "jelly",
      oV = "jelly-duo",
      hV = "jelly-fill",
      qV = "notdog",
      GV = "notdog-duo",
      JV = "slab",
      NV = "slab-press",
      RV = "thumbprint",
      MV = "utility",
      AV = "utility-duo",
      yV = "utility-fill",
      xV = "whiteboard",
      HV = [aV, iV, zV, uV, vV, DV, BV, QV, oV, hV, qV, GV, JV, NV, RV, MV, AV, yV, xV],
      mV = (IV(IV(IV(IV(IV(IV(IV(IV(IV(IV(sV = {}, aV, "Classic"), iV, "Duotone"), zV, "Sharp"), uV, "Sharp Duotone"), vV, "Chisel"), DV, "Etch"), BV, "Graphite"), QV, "Jelly"), oV, "Jelly Duo"), hV, "Jelly Fill"), IV(IV(IV(IV(IV(IV(IV(IV(IV(sV, qV, "Notdog"), GV, "Notdog Duo"), JV, "Slab"), NV, "Slab Press"), RV, "Thumbprint"), MV, "Utility"), AV, "Utility Duo"), yV, "Utility Fill"), xV, "Whiteboard"), new Map([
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
      VX = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      XX = {
        fak: "kit",
        "fa-kit": "kit"
      },
      PX = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      tX = (IV(IV({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      pX = {
        "kit-duotone": "fakd"
      },
      fX = "duotone-group",
      IX = "swap-opacity",
      SX = "primary",
      gX = "secondary",
      jX = (IV(IV(IV(IV(IV(IV(IV(IV(IV(IV(YV = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), IV(IV(IV(IV(IV(IV(IV(IV(IV(YV, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), IV(IV({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      ZX = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      cX = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      bX = cX.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      kX = [].concat(ZV(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", fX, IX, SX, gX]).concat(cX.map((function(VV) {
        return "".concat(VV, "x")
      }))).concat(bX.map((function(VV) {
        return "w-".concat(VV)
      }))),
      LX = "___FONT_AWESOME___",
      TX = "svg-inline--fa",
      wX = "data-fa-i2svg",
      nX = "data-fa-pseudo-element",
      eX = "data-prefix",
      sX = "data-icon",
      YX = "fontawesome-i2svg",
      UX = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      CX = ["::before", "::after", ":before", ":after"],
      lX = function() {
        try {
          return !0
        } catch (VV) {
          return !1
        }
      }();

    function EX(VV) {
      return new Proxy(VV, {
        get: function(VV, XV) {
          return XV in VV ? VV[XV] : VV[aV]
        }
      })
    }
    var OX = gV({}, WV);
    OX[aV] = gV(gV(gV(gV({}, {
      "fa-duotone": "duotone"
    }), WV[aV]), XX), PX);
    var FX = EX(OX),
      KX = gV({}, {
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
    KX[aV] = gV(gV(gV(gV({}, {
      duotone: "fad"
    }), KX[aV]), tX), pX);
    var rX = EX(KX),
      WX = gV({}, jX);
    WX[aV] = gV(gV({}, WX[aV]), {
      fak: "fa-kit"
    });
    var dX = EX(WX),
      aX = gV({}, {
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
    aX[aV] = gV(gV({}, aX[aV]), {
      "fa-kit": "fak"
    });
    EX(aX);
    var iX = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      zX = "fa-layers-text",
      uX = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      vX = (EX(gV({}, {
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
      DX = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      BX = [].concat(ZV(["kit"]), ZV(kX)),
      QX = lV.FontAwesomeConfig || {};
    if (EV && "function" === typeof EV.querySelector) {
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
      ].forEach((function(VV) {
        var XV = jV(VV, 2),
          PV = XV[0],
          tV = XV[1],
          pV = function(VV) {
            return "" === VV || "false" !== VV && ("true" === VV || VV)
          }(function(VV) {
            var XV = EV.querySelector("script[" + VV + "]");
            if (XV) return XV.getAttribute(VV)
          }(PV));
        void 0 !== pV && null !== pV && (QX[tV] = pV)
      }))
    }
    var oX = {
      styleDefault: "solid",
      familyDefault: aV,
      cssPrefix: "fa",
      replacementClass: TX,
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
    QX.familyPrefix && (QX.cssPrefix = QX.familyPrefix);
    var hX = gV(gV({}, oX), QX);
    hX.autoReplaceSvg || (hX.observeMutations = !1);
    var qX = {};
    Object.keys(oX).forEach((function(VV) {
      Object.defineProperty(qX, VV, {
        enumerable: !0,
        set: function(XV) {
          hX[VV] = XV, GX.forEach((function(VV) {
            return VV(qX)
          }))
        },
        get: function() {
          return hX[VV]
        }
      })
    })), Object.defineProperty(qX, "familyPrefix", {
      enumerable: !0,
      set: function(VV) {
        hX.cssPrefix = VV, GX.forEach((function(VV) {
          return VV(qX)
        }))
      },
      get: function() {
        return hX.cssPrefix
      }
    }), lV.FontAwesomeConfig = qX;
    var GX = [];
    var JX = 16,
      NX = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function RX() {
      for (var VV = 12, XV = ""; VV-- > 0;) XV += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return XV
    }

    function MX(VV) {
      for (var XV = [], PV = (VV || []).length >>> 0; PV--;) XV[PV] = VV[PV];
      return XV
    }

    function AX(VV) {
      return VV.classList ? MX(VV.classList) : (VV.getAttribute("class") || "").split(" ").filter((function(VV) {
        return VV
      }))
    }

    function yX(VV) {
      return "".concat(VV).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function xX(VV) {
      return Object.keys(VV || {}).reduce((function(XV, PV) {
        return XV + "".concat(PV, ": ").concat(VV[PV].trim(), ";")
      }), "")
    }

    function HX(VV) {
      return VV.size !== NX.size || VV.x !== NX.x || VV.y !== NX.y || VV.rotate !== NX.rotate || VV.flipX || VV.flipY
    }

    function mX() {
      var VV = "fa",
        XV = TX,
        PV = qX.cssPrefix,
        tV = qX.replacementClass,
        pV = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (PV !== VV || tV !== XV) {
        var fV = new RegExp("\\.".concat(VV, "\\-"), "g"),
          IV = new RegExp("\\--".concat(VV, "\\-"), "g"),
          SV = new RegExp("\\.".concat(XV), "g");
        pV = pV.replace(fV, ".".concat(PV, "-")).replace(IV, "--".concat(PV, "-")).replace(SV, ".".concat(tV))
      }
      return pV
    }
    var VP = !1;

    function XP() {
      qX.autoAddCss && !VP && (! function(VV) {
        if (VV && KV) {
          var XV = EV.createElement("style");
          XV.setAttribute("type", "text/css"), XV.innerHTML = VV;
          for (var PV = EV.head.childNodes, tV = null, pV = PV.length - 1; pV > -1; pV--) {
            var fV = PV[pV],
              IV = (fV.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(IV) > -1 && (tV = fV)
          }
          EV.head.insertBefore(XV, tV)
        }
      }(mX()), VP = !0)
    }
    var PP = {
        mixout: function() {
          return {
            dom: {
              css: mX,
              insertCss: XP
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              XP()
            },
            beforeI2svg: function() {
              XP()
            }
          }
        }
      },
      tP = lV || {};
    tP[LX] || (tP[LX] = {}), tP[LX].styles || (tP[LX].styles = {}), tP[LX].hooks || (tP[LX].hooks = {}), tP[LX].shims || (tP[LX].shims = []);
    var pP = tP[LX],
      fP = [],
      IP = function() {
        EV.removeEventListener("DOMContentLoaded", IP), SP = 1, fP.map((function(VV) {
          return VV()
        }))
      },
      SP = !1;

    function gP(VV) {
      var XV = VV.tag,
        PV = VV.attributes,
        tV = void 0 === PV ? {} : PV,
        pV = VV.children,
        fV = void 0 === pV ? [] : pV;
      return "string" === typeof VV ? yX(VV) : "<".concat(XV, " ").concat(function(VV) {
        return Object.keys(VV || {}).reduce((function(XV, PV) {
          return XV + "".concat(PV, '="').concat(yX(VV[PV]), '" ')
        }), "").trim()
      }(tV), ">").concat(fV.map(gP).join(""), "</").concat(XV, ">")
    }

    function jP(VV, XV, PV) {
      if (VV && VV[XV] && VV[XV][PV]) return {
        prefix: XV,
        iconName: PV,
        icon: VV[XV][PV]
      }
    }
    KV && ((SP = (EV.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(EV.readyState)) || EV.addEventListener("DOMContentLoaded", IP));
    var ZP = function(VV, XV, PV, tV) {
      var pV, fV, IV, SV = Object.keys(VV),
        gV = SV.length,
        jV = void 0 !== tV ? function(VV, XV) {
          return function(PV, tV, pV, fV) {
            return VV.call(XV, PV, tV, pV, fV)
          }
        }(XV, tV) : XV;
      for (void 0 === PV ? (pV = 1, IV = VV[SV[0]]) : (pV = 0, IV = PV); pV < gV; pV++) IV = jV(IV, VV[fV = SV[pV]], fV, VV);
      return IV
    };

    function cP(VV) {
      return 1 !== ZV(VV).length ? null : VV.codePointAt(0).toString(16)
    }

    function bP(VV) {
      return Object.keys(VV).reduce((function(XV, PV) {
        var tV = VV[PV];
        return !!tV.icon ? XV[tV.iconName] = tV.icon : XV[PV] = tV, XV
      }), {})
    }

    function kP(VV, XV) {
      var PV = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        tV = void 0 !== PV && PV,
        pV = bP(XV);
      "function" !== typeof pP.hooks.addPack || tV ? pP.styles[VV] = gV(gV({}, pP.styles[VV] || {}), pV) : pP.hooks.addPack(VV, bP(XV)), "fas" === VV && kP("fa", XV)
    }
    var LP = pP.styles,
      TP = pP.shims,
      wP = Object.keys(dX),
      nP = wP.reduce((function(VV, XV) {
        return VV[XV] = Object.keys(dX[XV]), VV
      }), {}),
      eP = null,
      sP = {},
      YP = {},
      UP = {},
      CP = {},
      lP = {};

    function EP(VV, XV) {
      var PV, tV = XV.split("-"),
        pV = tV[0],
        fV = tV.slice(1).join("-");
      return pV !== VV || "" === fV || (PV = fV, ~BX.indexOf(PV)) ? null : fV
    }
    var OP, FP = function() {
      var VV = function(VV) {
        return ZP(LP, (function(XV, PV, tV) {
          return XV[tV] = ZP(PV, VV, {}), XV
        }), {})
      };
      sP = VV((function(VV, XV, PV) {
        (XV[3] && (VV[XV[3]] = PV), XV[2]) && XV[2].filter((function(VV) {
          return "number" === typeof VV
        })).forEach((function(XV) {
          VV[XV.toString(16)] = PV
        }));
        return VV
      })), YP = VV((function(VV, XV, PV) {
        (VV[PV] = PV, XV[2]) && XV[2].filter((function(VV) {
          return "string" === typeof VV
        })).forEach((function(XV) {
          VV[XV] = PV
        }));
        return VV
      })), lP = VV((function(VV, XV, PV) {
        var tV = XV[2];
        return VV[PV] = PV, tV.forEach((function(XV) {
          VV[XV] = PV
        })), VV
      }));
      var XV = "far" in LP || qX.autoFetchSvg,
        PV = ZP(TP, (function(VV, PV) {
          var tV = PV[0],
            pV = PV[1],
            fV = PV[2];
          return "far" !== pV || XV || (pV = "fas"), "string" === typeof tV && (VV.names[tV] = {
            prefix: pV,
            iconName: fV
          }), "number" === typeof tV && (VV.unicodes[tV.toString(16)] = {
            prefix: pV,
            iconName: fV
          }), VV
        }), {
          names: {},
          unicodes: {}
        });
      UP = PV.names, CP = PV.unicodes, eP = aP(qX.styleDefault, {
        family: qX.familyDefault
      })
    };

    function KP(VV, XV) {
      return (sP[VV] || {})[XV]
    }

    function rP(VV, XV) {
      return (lP[VV] || {})[XV]
    }

    function WP(VV) {
      return UP[VV] || {
        prefix: null,
        iconName: null
      }
    }

    function dP() {
      return eP
    }
    OP = function(VV) {
      eP = aP(VV.styleDefault, {
        family: qX.familyDefault
      })
    }, GX.push(OP), FP();

    function aP(VV) {
      var XV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        PV = void 0 === XV ? aV : XV,
        tV = FX[PV][VV];
      if (PV === iV && !VV) return "fad";
      var pV = rX[PV][VV] || rX[PV][tV],
        fV = VV in pP.styles ? VV : null;
      return pV || fV || null
    }

    function iP(VV) {
      return VV.sort().filter((function(VV, XV, PV) {
        return PV.indexOf(VV) === XV
      }))
    }
    var zP = ZX.concat(VX);

    function uP(VV) {
      var XV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        PV = void 0 !== XV && XV,
        tV = null,
        pV = iP(VV.filter((function(VV) {
          return zP.includes(VV)
        }))),
        fV = iP(VV.filter((function(VV) {
          return !zP.includes(VV)
        }))),
        IV = jV(pV.filter((function(VV) {
          return tV = VV, !dV.includes(VV)
        })), 1)[0],
        SV = void 0 === IV ? null : IV,
        ZV = function(VV) {
          var XV = aV,
            PV = wP.reduce((function(VV, XV) {
              return VV[XV] = "".concat(qX.cssPrefix, "-").concat(XV), VV
            }), {});
          return HV.forEach((function(tV) {
            (VV.includes(PV[tV]) || VV.some((function(VV) {
              return nP[tV].includes(VV)
            }))) && (XV = tV)
          })), XV
        }(pV),
        cV = gV(gV({}, function(VV) {
          var XV = [],
            PV = null;
          return VV.forEach((function(VV) {
            var tV = EP(qX.cssPrefix, VV);
            tV ? PV = tV : VV && XV.push(VV)
          })), {
            iconName: PV,
            rest: XV
          }
        }(fV)), {}, {
          prefix: aP(SV, {
            family: ZV
          })
        });
      return gV(gV(gV({}, cV), function(VV) {
        var XV = VV.values,
          PV = VV.family,
          tV = VV.canonical,
          pV = VV.givenPrefix,
          fV = void 0 === pV ? "" : pV,
          IV = VV.styles,
          SV = void 0 === IV ? {} : IV,
          gV = VV.config,
          jV = void 0 === gV ? {} : gV,
          ZV = PV === iV,
          cV = XV.includes("fa-duotone") || XV.includes("fad"),
          bV = "duotone" === jV.familyDefault,
          kV = "fad" === tV.prefix || "fa-duotone" === tV.prefix;
        !ZV && (cV || bV || kV) && (tV.prefix = "fad");
        (XV.includes("fa-brands") || XV.includes("fab")) && (tV.prefix = "fab");
        if (!tV.prefix && vP.includes(PV)) {
          if (Object.keys(SV).find((function(VV) {
              return DP.includes(VV)
            })) || jV.autoFetchSvg) {
            var LV = mV.get(PV).defaultShortPrefixId;
            tV.prefix = LV, tV.iconName = rP(tV.prefix, tV.iconName) || tV.iconName
          }
        }
        "fa" !== tV.prefix && "fa" !== fV || (tV.prefix = dP() || "fas");
        return tV
      }({
        values: VV,
        family: ZV,
        styles: LP,
        config: qX,
        canonical: cV,
        givenPrefix: tV
      })), function(VV, XV, PV) {
        var tV = PV.prefix,
          pV = PV.iconName;
        if (VV || !tV || !pV) return {
          prefix: tV,
          iconName: pV
        };
        var fV = "fa" === XV ? WP(pV) : {},
          IV = rP(tV, pV);
        pV = fV.iconName || IV || pV, "far" !== (tV = fV.prefix || tV) || LP.far || !LP.fas || qX.autoFetchSvg || (tV = "fas");
        return {
          prefix: tV,
          iconName: pV
        }
      }(PV, tV, cV))
    }
    var vP = HV.filter((function(VV) {
        return VV !== aV || VV !== iV
      })),
      DP = Object.keys(jX).filter((function(VV) {
        return VV !== aV
      })).map((function(VV) {
        return Object.keys(jX[VV])
      })).flat();
    var BP = function() {
        return function(VV, XV, PV) {
          return XV && pV(VV.prototype, XV), PV && pV(VV, PV), Object.defineProperty(VV, "prototype", {
            writable: !1
          }), VV
        }((function VV() {
          ! function(VV, XV) {
            if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
          }(this, VV), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var VV = this, XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
            var pV = PV.reduce(this._pullDefinitions, {});
            Object.keys(pV).forEach((function(XV) {
              VV.definitions[XV] = gV(gV({}, VV.definitions[XV] || {}), pV[XV]), kP(XV, pV[XV]);
              var PV = dX[aV][XV];
              PV && kP(PV, pV[XV]), FP()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(VV, XV) {
            var PV = XV.prefix && XV.iconName && XV.icon ? {
              0: XV
            } : XV;
            return Object.keys(PV).map((function(XV) {
              var tV = PV[XV],
                pV = tV.prefix,
                fV = tV.iconName,
                IV = tV.icon,
                SV = IV[2];
              VV[pV] || (VV[pV] = {}), SV.length > 0 && SV.forEach((function(XV) {
                "string" === typeof XV && (VV[pV][XV] = IV)
              })), VV[pV][fV] = IV
            })), VV
          }
        }])
      }(),
      QP = [],
      oP = {},
      hP = {},
      qP = Object.keys(hP);

    function GP(VV, XV) {
      for (var PV = arguments.length, tV = new Array(PV > 2 ? PV - 2 : 0), pV = 2; pV < PV; pV++) tV[pV - 2] = arguments[pV];
      return (oP[VV] || []).forEach((function(VV) {
        XV = VV.apply(null, [XV].concat(tV))
      })), XV
    }

    function JP(VV) {
      for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
      (oP[VV] || []).forEach((function(VV) {
        VV.apply(null, PV)
      }))
    }

    function NP() {
      var VV = arguments[0],
        XV = Array.prototype.slice.call(arguments, 1);
      return hP[VV] ? hP[VV].apply(null, XV) : void 0
    }

    function RP(VV) {
      "fa" === VV.prefix && (VV.prefix = "fas");
      var XV = VV.iconName,
        PV = VV.prefix || dP();
      if (XV) return XV = rP(PV, XV) || XV, jP(MP.definitions, PV, XV) || jP(pP.styles, PV, XV)
    }
    var MP = new BP,
      AP = {
        i2svg: function() {
          var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return KV ? (JP("beforeI2svg", VV), NP("pseudoElements2svg", VV), NP("i2svg", VV)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var VV, XV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            PV = XV.autoReplaceSvgRoot;
          !1 === qX.autoReplaceSvg && (qX.autoReplaceSvg = !0), qX.observeMutations = !0, VV = function() {
            xP({
              autoReplaceSvgRoot: PV
            }), JP("watch", XV)
          }, KV && (SP ? setTimeout(VV, 0) : fP.push(VV))
        }
      },
      yP = {
        noAuto: function() {
          qX.autoReplaceSvg = !1, qX.observeMutations = !1, JP("noAuto")
        },
        config: qX,
        dom: AP,
        parse: {
          icon: function(VV) {
            if (null === VV) return null;
            if ("object" === bV(VV) && VV.prefix && VV.iconName) return {
              prefix: VV.prefix,
              iconName: rP(VV.prefix, VV.iconName) || VV.iconName
            };
            if (Array.isArray(VV) && 2 === VV.length) {
              var XV = 0 === VV[1].indexOf("fa-") ? VV[1].slice(3) : VV[1],
                PV = aP(VV[0]);
              return {
                prefix: PV,
                iconName: rP(PV, XV) || XV
              }
            }
            if ("string" === typeof VV && (VV.indexOf("".concat(qX.cssPrefix, "-")) > -1 || VV.match(iX))) {
              var tV = uP(VV.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: tV.prefix || dP(),
                iconName: rP(tV.prefix, tV.iconName) || tV.iconName
              }
            }
            if ("string" === typeof VV) {
              var pV = dP();
              return {
                prefix: pV,
                iconName: rP(pV, VV) || VV
              }
            }
          }
        },
        library: MP,
        findIconDefinition: RP,
        toHtml: gP
      },
      xP = function() {
        var VV = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          XV = void 0 === VV ? EV : VV;
        (Object.keys(pP.styles).length > 0 || qX.autoFetchSvg) && KV && qX.autoReplaceSvg && yP.dom.i2svg({
          node: XV
        })
      };

    function HP(VV, XV) {
      return Object.defineProperty(VV, "abstract", {
        get: XV
      }), Object.defineProperty(VV, "html", {
        get: function() {
          return VV.abstract.map((function(VV) {
            return gP(VV)
          }))
        }
      }), Object.defineProperty(VV, "node", {
        get: function() {
          if (KV) {
            var XV = EV.createElement("div");
            return XV.innerHTML = VV.html, XV.children
          }
        }
      }), VV
    }

    function mP(VV) {
      var XV = VV.icons,
        PV = XV.main,
        tV = XV.mask,
        pV = VV.prefix,
        fV = VV.iconName,
        IV = VV.transform,
        SV = VV.symbol,
        jV = VV.maskId,
        ZV = VV.extra,
        cV = VV.watchable,
        bV = void 0 !== cV && cV,
        kV = tV.found ? tV : PV,
        LV = kV.width,
        TV = kV.height,
        wV = [qX.replacementClass, fV ? "".concat(qX.cssPrefix, "-").concat(fV) : ""].filter((function(VV) {
          return -1 === ZV.classes.indexOf(VV)
        })).filter((function(VV) {
          return "" !== VV || !!VV
        })).concat(ZV.classes).join(" "),
        nV = {
          children: [],
          attributes: gV(gV({}, ZV.attributes), {}, {
            "data-prefix": pV,
            "data-icon": fV,
            class: wV,
            role: ZV.attributes.role || "img",
            viewBox: "0 0 ".concat(LV, " ").concat(TV)
          })
        };
      (function(VV) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(XV) {
          return XV in VV
        }))
      })(ZV.attributes) || ZV.attributes["aria-hidden"] || (nV.attributes["aria-hidden"] = "true"), bV && (nV.attributes[wX] = "");
      var eV = gV(gV({}, nV), {}, {
          prefix: pV,
          iconName: fV,
          main: PV,
          mask: tV,
          maskId: jV,
          transform: IV,
          symbol: SV,
          styles: gV({}, ZV.styles)
        }),
        sV = tV.found && PV.found ? NP("generateAbstractMask", eV) || {
          children: [],
          attributes: {}
        } : NP("generateAbstractIcon", eV) || {
          children: [],
          attributes: {}
        },
        YV = sV.children,
        UV = sV.attributes;
      return eV.children = YV, eV.attributes = UV, SV ? function(VV) {
        var XV = VV.prefix,
          PV = VV.iconName,
          tV = VV.children,
          pV = VV.attributes,
          fV = VV.symbol,
          IV = !0 === fV ? "".concat(XV, "-").concat(qX.cssPrefix, "-").concat(PV) : fV;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: gV(gV({}, pV), {}, {
              id: IV
            }),
            children: tV
          }]
        }]
      }(eV) : function(VV) {
        var XV = VV.children,
          PV = VV.main,
          tV = VV.mask,
          pV = VV.attributes,
          fV = VV.styles,
          IV = VV.transform;
        if (HX(IV) && PV.found && !tV.found) {
          var SV = {
            x: PV.width / PV.height / 2,
            y: .5
          };
          pV.style = xX(gV(gV({}, fV), {}, {
            "transform-origin": "".concat(SV.x + IV.x / 16, "em ").concat(SV.y + IV.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: pV,
          children: XV
        }]
      }(eV)
    }

    function Vt(VV) {
      var XV = VV.content,
        PV = VV.width,
        tV = VV.height,
        pV = VV.transform,
        fV = VV.extra,
        IV = VV.watchable,
        SV = void 0 !== IV && IV,
        jV = gV(gV({}, fV.attributes), {}, {
          class: fV.classes.join(" ")
        });
      SV && (jV[wX] = "");
      var ZV = gV({}, fV.styles);
      HX(pV) && (ZV.transform = function(VV) {
        var XV = VV.transform,
          PV = VV.width,
          tV = void 0 === PV ? 16 : PV,
          pV = VV.height,
          fV = void 0 === pV ? 16 : pV,
          IV = VV.startCentered,
          SV = void 0 !== IV && IV,
          gV = "";
        return gV += SV && rV ? "translate(".concat(XV.x / JX - tV / 2, "em, ").concat(XV.y / JX - fV / 2, "em) ") : SV ? "translate(calc(-50% + ".concat(XV.x / JX, "em), calc(-50% + ").concat(XV.y / JX, "em)) ") : "translate(".concat(XV.x / JX, "em, ").concat(XV.y / JX, "em) "), gV += "scale(".concat(XV.size / JX * (XV.flipX ? -1 : 1), ", ").concat(XV.size / JX * (XV.flipY ? -1 : 1), ") "), gV + "rotate(".concat(XV.rotate, "deg) ")
      }({
        transform: pV,
        startCentered: !0,
        width: PV,
        height: tV
      }), ZV["-webkit-transform"] = ZV.transform);
      var cV = xX(ZV);
      cV.length > 0 && (jV.style = cV);
      var bV = [];
      return bV.push({
        tag: "span",
        attributes: jV,
        children: [XV]
      }), bV
    }
    var Xt = pP.styles;

    function Pt(VV) {
      var XV = VV[0],
        PV = VV[1],
        tV = jV(VV.slice(4), 1)[0];
      return {
        found: !0,
        width: XV,
        height: PV,
        icon: Array.isArray(tV) ? {
          tag: "g",
          attributes: {
            class: "".concat(qX.cssPrefix, "-").concat(DX.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(qX.cssPrefix, "-").concat(DX.SECONDARY),
              fill: "currentColor",
              d: tV[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(qX.cssPrefix, "-").concat(DX.PRIMARY),
              fill: "currentColor",
              d: tV[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: tV
          }
        }
      }
    }
    var tt = {
      found: !1,
      width: 512,
      height: 512
    };

    function pt(VV, XV) {
      var PV = XV;
      return "fa" === XV && null !== qX.styleDefault && (XV = dP()), new Promise((function(tV, pV) {
        if ("fa" === PV) {
          var fV = WP(VV) || {};
          VV = fV.iconName || VV, XV = fV.prefix || XV
        }
        if (VV && XV && Xt[XV] && Xt[XV][VV]) return tV(Pt(Xt[XV][VV]));
        ! function(VV, XV) {
          lX || qX.showMissingIcons || !VV || console.error('Icon with name "'.concat(VV, '" and prefix "').concat(XV, '" is missing.'))
        }(VV, XV), tV(gV(gV({}, tt), {}, {
          icon: qX.showMissingIcons && VV && NP("missingIconAbstract") || {}
        }))
      }))
    }
    var ft = function() {},
      It = qX.measurePerformance && FV && FV.mark && FV.measure ? FV : {
        mark: ft,
        measure: ft
      },
      St = 'FA "7.2.0"',
      gt = function(VV) {
        It.mark("".concat(St, " ").concat(VV, " ends")), It.measure("".concat(St, " ").concat(VV), "".concat(St, " ").concat(VV, " begins"), "".concat(St, " ").concat(VV, " ends"))
      },
      jt = function(VV) {
        return It.mark("".concat(St, " ").concat(VV, " begins")),
          function() {
            return gt(VV)
          }
      },
      Zt = function() {};

    function ct(VV) {
      return "string" === typeof(VV.getAttribute ? VV.getAttribute(wX) : null)
    }

    function bt(VV) {
      return EV.createElementNS("http://www.w3.org/2000/svg", VV)
    }

    function kt(VV) {
      return EV.createElement(VV)
    }

    function Lt(VV) {
      var XV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        PV = void 0 === XV ? "svg" === VV.tag ? bt : kt : XV;
      if ("string" === typeof VV) return EV.createTextNode(VV);
      var tV = PV(VV.tag);
      return Object.keys(VV.attributes || []).forEach((function(XV) {
        tV.setAttribute(XV, VV.attributes[XV])
      })), (VV.children || []).forEach((function(VV) {
        tV.appendChild(Lt(VV, {
          ceFn: PV
        }))
      })), tV
    }
    var Tt = {
      replace: function(VV) {
        var XV = VV[0];
        if (XV.parentNode)
          if (VV[1].forEach((function(VV) {
              XV.parentNode.insertBefore(Lt(VV), XV)
            })), null === XV.getAttribute(wX) && qX.keepOriginalSource) {
            var PV = EV.createComment(function(VV) {
              var XV = " ".concat(VV.outerHTML, " ");
              return "".concat(XV, "Font Awesome fontawesome.com ")
            }(XV));
            XV.parentNode.replaceChild(PV, XV)
          } else XV.remove()
      },
      nest: function(VV) {
        var XV = VV[0],
          PV = VV[1];
        if (~AX(XV).indexOf(qX.replacementClass)) return Tt.replace(VV);
        var tV = new RegExp("".concat(qX.cssPrefix, "-.*"));
        if (delete PV[0].attributes.id, PV[0].attributes.class) {
          var pV = PV[0].attributes.class.split(" ").reduce((function(VV, XV) {
            return XV === qX.replacementClass || XV.match(tV) ? VV.toSvg.push(XV) : VV.toNode.push(XV), VV
          }), {
            toNode: [],
            toSvg: []
          });
          PV[0].attributes.class = pV.toSvg.join(" "), 0 === pV.toNode.length ? XV.removeAttribute("class") : XV.setAttribute("class", pV.toNode.join(" "))
        }
        var fV = PV.map((function(VV) {
          return gP(VV)
        })).join("\n");
        XV.setAttribute(wX, ""), XV.innerHTML = fV
      }
    };

    function wt(VV) {
      VV()
    }

    function nt(VV, XV) {
      var PV = "function" === typeof XV ? XV : Zt;
      if (0 === VV.length) PV();
      else {
        var tV = wt;
        "async" === qX.mutateApproach && (tV = lV.requestAnimationFrame || wt), tV((function() {
          var XV = !0 === qX.autoReplaceSvg ? Tt.replace : Tt[qX.autoReplaceSvg] || Tt.replace,
            tV = jt("mutate");
          VV.map(XV), tV(), PV()
        }))
      }
    }
    var et = !1;

    function st() {
      et = !0
    }

    function Yt() {
      et = !1
    }
    var Ut = null;

    function Ct(VV) {
      if (OV && qX.observeMutations) {
        var XV = VV.treeCallback,
          PV = void 0 === XV ? Zt : XV,
          tV = VV.nodeCallback,
          pV = void 0 === tV ? Zt : tV,
          fV = VV.pseudoElementsCallback,
          IV = void 0 === fV ? Zt : fV,
          SV = VV.observeMutationsRoot,
          gV = void 0 === SV ? EV : SV;
        Ut = new OV((function(VV) {
          if (!et) {
            var XV = dP();
            MX(VV).forEach((function(VV) {
              if ("childList" === VV.type && VV.addedNodes.length > 0 && !ct(VV.addedNodes[0]) && (qX.searchPseudoElements && IV(VV.target), PV(VV.target)), "attributes" === VV.type && VV.target.parentNode && qX.searchPseudoElements && IV([VV.target], !0), "attributes" === VV.type && ct(VV.target) && ~vX.indexOf(VV.attributeName))
                if ("class" === VV.attributeName && function(VV) {
                    var XV = VV.getAttribute ? VV.getAttribute(eX) : null,
                      PV = VV.getAttribute ? VV.getAttribute(sX) : null;
                    return XV && PV
                  }(VV.target)) {
                  var tV = uP(AX(VV.target)),
                    fV = tV.prefix,
                    SV = tV.iconName;
                  VV.target.setAttribute(eX, fV || XV), SV && VV.target.setAttribute(sX, SV)
                } else(gV = VV.target) && gV.classList && gV.classList.contains && gV.classList.contains(qX.replacementClass) && pV(VV.target);
              var gV
            }))
          }
        })), KV && Ut.observe(gV, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function lt(VV) {
      var XV, PV, tV = VV.getAttribute("data-prefix"),
        pV = VV.getAttribute("data-icon"),
        fV = void 0 !== VV.innerText ? VV.innerText.trim() : "",
        IV = uP(AX(VV));
      return IV.prefix || (IV.prefix = dP()), tV && pV && (IV.prefix = tV, IV.iconName = pV), IV.iconName && IV.prefix || (IV.prefix && fV.length > 0 && (IV.iconName = (XV = IV.prefix, PV = VV.innerText, (YP[XV] || {})[PV] || KP(IV.prefix, cP(VV.innerText)))), !IV.iconName && qX.autoFetchSvg && VV.firstChild && VV.firstChild.nodeType === Node.TEXT_NODE && (IV.iconName = VV.firstChild.data)), IV
    }

    function Et(VV) {
      var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        PV = lt(VV),
        tV = PV.iconName,
        pV = PV.prefix,
        fV = PV.rest,
        IV = function(VV) {
          return MX(VV.attributes).reduce((function(VV, XV) {
            return "class" !== VV.name && "style" !== VV.name && (VV[XV.name] = XV.value), VV
          }), {})
        }(VV),
        SV = GP("parseNodeAttributes", {}, VV),
        jV = XV.styleParser ? function(VV) {
          var XV = VV.getAttribute("style"),
            PV = [];
          return XV && (PV = XV.split(";").reduce((function(VV, XV) {
            var PV = XV.split(":"),
              tV = PV[0],
              pV = PV.slice(1);
            return tV && pV.length > 0 && (VV[tV] = pV.join(":").trim()), VV
          }), {})), PV
        }(VV) : [];
      return gV({
        iconName: tV,
        prefix: pV,
        transform: NX,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: fV,
          styles: jV,
          attributes: IV
        }
      }, SV)
    }
    var Ot = pP.styles;

    function Ft(VV) {
      var XV = "nest" === qX.autoReplaceSvg ? Et(VV, {
        styleParser: !1
      }) : Et(VV);
      return ~XV.extra.classes.indexOf(zX) ? NP("generateLayersText", VV, XV) : NP("generateSvgReplacementMutation", VV, XV)
    }

    function Kt(VV) {
      var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!KV) return Promise.resolve();
      var PV = EV.documentElement.classList,
        tV = function(VV) {
          return PV.add("".concat(YX, "-").concat(VV))
        },
        pV = function(VV) {
          return PV.remove("".concat(YX, "-").concat(VV))
        },
        fV = qX.autoFetchSvg ? [].concat(ZV(VX), ZV(ZX)) : dV.concat(Object.keys(Ot));
      fV.includes("fa") || fV.push("fa");
      var IV = [".".concat(zX, ":not([").concat(wX, "])")].concat(fV.map((function(VV) {
        return ".".concat(VV, ":not([").concat(wX, "])")
      }))).join(", ");
      if (0 === IV.length) return Promise.resolve();
      var SV = [];
      try {
        SV = MX(VV.querySelectorAll(IV))
      } catch (cV) {}
      if (!(SV.length > 0)) return Promise.resolve();
      tV("pending"), pV("complete");
      var gV = jt("onTree"),
        jV = SV.reduce((function(VV, XV) {
          try {
            var PV = Ft(XV);
            PV && VV.push(PV)
          } catch (cV) {
            lX || "MissingIcon" === cV.name && console.error(cV)
          }
          return VV
        }), []);
      return new Promise((function(VV, PV) {
        Promise.all(jV).then((function(PV) {
          nt(PV, (function() {
            tV("active"), tV("complete"), pV("pending"), "function" === typeof XV && XV(), gV(), VV()
          }))
        })).catch((function(VV) {
          gV(), PV(VV)
        }))
      }))
    }

    function rt(VV) {
      var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Ft(VV).then((function(VV) {
        VV && nt([VV], XV)
      }))
    }
    var Wt = function(VV) {
        var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          PV = XV.transform,
          tV = void 0 === PV ? NX : PV,
          pV = XV.symbol,
          fV = void 0 !== pV && pV,
          IV = XV.mask,
          SV = void 0 === IV ? null : IV,
          jV = XV.maskId,
          ZV = void 0 === jV ? null : jV,
          cV = XV.classes,
          bV = void 0 === cV ? [] : cV,
          kV = XV.attributes,
          LV = void 0 === kV ? {} : kV,
          TV = XV.styles,
          wV = void 0 === TV ? {} : TV;
        if (VV) {
          var nV = VV.prefix,
            eV = VV.iconName,
            sV = VV.icon;
          return HP(gV({
            type: "icon"
          }, VV), (function() {
            return JP("beforeDOMElementCreation", {
              iconDefinition: VV,
              params: XV
            }), mP({
              icons: {
                main: Pt(sV),
                mask: SV ? Pt(SV.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: nV,
              iconName: eV,
              transform: gV(gV({}, NX), tV),
              symbol: fV,
              maskId: ZV,
              extra: {
                attributes: LV,
                styles: wV,
                classes: bV
              }
            })
          }))
        }
      },
      dt = {
        mixout: function() {
          return {
            icon: (VV = Wt, function(XV) {
              var PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                tV = (XV || {}).icon ? XV : RP(XV || {}),
                pV = PV.mask;
              return pV && (pV = (pV || {}).icon ? pV : RP(pV || {})), VV(tV, gV(gV({}, PV), {}, {
                mask: pV
              }))
            })
          };
          var VV
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(VV) {
              return VV.treeCallback = Kt, VV.nodeCallback = rt, VV
            }
          }
        },
        provides: function(VV) {
          VV.i2svg = function(VV) {
            var XV = VV.node,
              PV = void 0 === XV ? EV : XV,
              tV = VV.callback;
            return Kt(PV, void 0 === tV ? function() {} : tV)
          }, VV.generateSvgReplacementMutation = function(VV, XV) {
            var PV = XV.iconName,
              tV = XV.prefix,
              pV = XV.transform,
              fV = XV.symbol,
              IV = XV.mask,
              SV = XV.maskId,
              gV = XV.extra;
            return new Promise((function(XV, ZV) {
              Promise.all([pt(PV, tV), IV.iconName ? pt(IV.iconName, IV.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(IV) {
                var ZV = jV(IV, 2),
                  cV = ZV[0],
                  bV = ZV[1];
                XV([VV, mP({
                  icons: {
                    main: cV,
                    mask: bV
                  },
                  prefix: tV,
                  iconName: PV,
                  transform: pV,
                  symbol: fV,
                  maskId: SV,
                  extra: gV,
                  watchable: !0
                })])
              })).catch(ZV)
            }))
          }, VV.generateAbstractIcon = function(VV) {
            var XV, PV = VV.children,
              tV = VV.attributes,
              pV = VV.main,
              fV = VV.transform,
              IV = xX(VV.styles);
            return IV.length > 0 && (tV.style = IV), HX(fV) && (XV = NP("generateAbstractTransformGrouping", {
              main: pV,
              transform: fV,
              containerWidth: pV.width,
              iconWidth: pV.width
            })), PV.push(XV || pV.icon), {
              children: PV,
              attributes: tV
            }
          }
        }
      },
      it = {
        mixout: function() {
          return {
            layer: function(VV) {
              var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                PV = XV.classes,
                tV = void 0 === PV ? [] : PV;
              return HP({
                type: "layer"
              }, (function() {
                JP("beforeDOMElementCreation", {
                  assembler: VV,
                  params: XV
                });
                var PV = [];
                return VV((function(VV) {
                  Array.isArray(VV) ? VV.map((function(VV) {
                    PV = PV.concat(VV.abstract)
                  })) : PV = PV.concat(VV.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(qX.cssPrefix, "-layers")].concat(ZV(tV)).join(" ")
                  },
                  children: PV
                }]
              }))
            }
          }
        }
      },
      zt = {
        mixout: function() {
          return {
            counter: function(VV) {
              var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                PV = XV.title,
                tV = void 0 === PV ? null : PV,
                pV = XV.classes,
                fV = void 0 === pV ? [] : pV,
                IV = XV.attributes,
                SV = void 0 === IV ? {} : IV,
                jV = XV.styles,
                cV = void 0 === jV ? {} : jV;
              return HP({
                type: "counter",
                content: VV
              }, (function() {
                return JP("beforeDOMElementCreation", {
                    content: VV,
                    params: XV
                  }),
                  function(VV) {
                    var XV = VV.content,
                      PV = VV.extra,
                      tV = gV(gV({}, PV.attributes), {}, {
                        class: PV.classes.join(" ")
                      }),
                      pV = xX(PV.styles);
                    pV.length > 0 && (tV.style = pV);
                    var fV = [];
                    return fV.push({
                      tag: "span",
                      attributes: tV,
                      children: [XV]
                    }), fV
                  }({
                    content: VV.toString(),
                    title: tV,
                    extra: {
                      attributes: SV,
                      styles: cV,
                      classes: ["".concat(qX.cssPrefix, "-layers-counter")].concat(ZV(fV))
                    }
                  })
              }))
            }
          }
        }
      },
      ut = {
        mixout: function() {
          return {
            text: function(VV) {
              var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                PV = XV.transform,
                tV = void 0 === PV ? NX : PV,
                pV = XV.classes,
                fV = void 0 === pV ? [] : pV,
                IV = XV.attributes,
                SV = void 0 === IV ? {} : IV,
                jV = XV.styles,
                cV = void 0 === jV ? {} : jV;
              return HP({
                type: "text",
                content: VV
              }, (function() {
                return JP("beforeDOMElementCreation", {
                  content: VV,
                  params: XV
                }), Vt({
                  content: VV,
                  transform: gV(gV({}, NX), tV),
                  extra: {
                    attributes: SV,
                    styles: cV,
                    classes: ["".concat(qX.cssPrefix, "-layers-text")].concat(ZV(fV))
                  }
                })
              }))
            }
          }
        },
        provides: function(VV) {
          VV.generateLayersText = function(VV, XV) {
            var PV = XV.transform,
              tV = XV.extra,
              pV = null,
              fV = null;
            if (rV) {
              var IV = parseInt(getComputedStyle(VV).fontSize, 10),
                SV = VV.getBoundingClientRect();
              pV = SV.width / IV, fV = SV.height / IV
            }
            return Promise.resolve([VV, Vt({
              content: VV.innerHTML,
              width: pV,
              height: fV,
              transform: PV,
              extra: tV,
              watchable: !0
            })])
          }
        }
      },
      vt = new RegExp('"', "ug"),
      Dt = [1105920, 1112319],
      Bt = gV(gV(gV(gV({}, {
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
      Qt = Object.keys(Bt).reduce((function(VV, XV) {
        return VV[XV.toLowerCase()] = Bt[XV], VV
      }), {}),
      ot = Object.keys(Qt).reduce((function(VV, XV) {
        var PV = Qt[XV];
        return VV[XV] = PV[900] || ZV(Object.entries(PV))[0][1], VV
      }), {});

    function ht(VV, XV) {
      var PV = "".concat("data-fa-pseudo-element-pending").concat(XV.replace(":", "-"));
      return new Promise((function(tV, pV) {
        if (null !== VV.getAttribute(PV)) return tV();
        var fV = MX(VV.children).filter((function(VV) {
            return VV.getAttribute(nX) === XV
          }))[0],
          IV = lV.getComputedStyle(VV, XV),
          SV = IV.getPropertyValue("font-family"),
          jV = SV.match(uX),
          cV = IV.getPropertyValue("font-weight"),
          bV = IV.getPropertyValue("content");
        if (fV && !jV) return VV.removeChild(fV), tV();
        if (jV && "none" !== bV && "" !== bV) {
          var kV = IV.getPropertyValue("content"),
            LV = function(VV, XV) {
              var PV = VV.replace(/^['"]|['"]$/g, "").toLowerCase(),
                tV = parseInt(XV),
                pV = isNaN(tV) ? "normal" : tV;
              return (Qt[PV] || {})[pV] || ot[PV]
            }(SV, cV),
            TV = function(VV) {
              return cP(ZV(VV.replace(vt, ""))[0] || "")
            }(kV),
            wV = jV[0].startsWith("FontAwesome"),
            nV = function(VV) {
              var XV = VV.getPropertyValue("font-feature-settings").includes("ss01"),
                PV = VV.getPropertyValue("content").replace(vt, ""),
                tV = PV.codePointAt(0),
                pV = tV >= Dt[0] && tV <= Dt[1],
                fV = 2 === PV.length && PV[0] === PV[1];
              return pV || fV || XV
            }(IV),
            eV = KP(LV, TV),
            sV = eV;
          if (wV) {
            var YV = function(VV) {
              var XV = CP[VV],
                PV = KP("fas", VV);
              return XV || (PV ? {
                prefix: "fas",
                iconName: PV
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(TV);
            YV.iconName && YV.prefix && (eV = YV.iconName, LV = YV.prefix)
          }
          if (!eV || nV || fV && fV.getAttribute(eX) === LV && fV.getAttribute(sX) === sV) tV();
          else {
            VV.setAttribute(PV, sV), fV && VV.removeChild(fV);
            var UV = {
                iconName: null,
                prefix: null,
                transform: NX,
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
              CV = UV.extra;
            CV.attributes[nX] = XV, pt(eV, LV).then((function(pV) {
              var fV = mP(gV(gV({}, UV), {}, {
                  icons: {
                    main: pV,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: LV,
                  iconName: sV,
                  extra: CV,
                  watchable: !0
                })),
                IV = EV.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === XV ? VV.insertBefore(IV, VV.firstChild) : VV.appendChild(IV), IV.outerHTML = fV.map((function(VV) {
                return gP(VV)
              })).join("\n"), VV.removeAttribute(PV), tV()
            })).catch(pV)
          }
        } else tV()
      }))
    }

    function qt(VV) {
      return Promise.all([ht(VV, "::before"), ht(VV, "::after")])
    }

    function Gt(VV) {
      return VV.parentNode !== document.head && !~UX.indexOf(VV.tagName.toUpperCase()) && !VV.getAttribute(nX) && (!VV.parentNode || "svg" !== VV.parentNode.tagName)
    }
    var Jt = function(VV) {
        return !!VV && CX.some((function(XV) {
          return VV.includes(XV)
        }))
      },
      Nt = function(VV) {
        if (!VV) return [];
        var XV = new Set,
          PV = VV.split(/,(?![^()]*\))/).map((function(VV) {
            return VV.trim()
          }));
        PV = PV.flatMap((function(VV) {
          return VV.includes("(") ? VV : VV.split(",").map((function(VV) {
            return VV.trim()
          }))
        }));
        var tV, pV = fV(PV);
        try {
          for (pV.s(); !(tV = pV.n()).done;) {
            var IV = tV.value;
            if (Jt(IV)) {
              var SV = CX.reduce((function(VV, XV) {
                return VV.replace(XV, "")
              }), IV);
              "" !== SV && "*" !== SV && XV.add(SV)
            }
          }
        } catch (gV) {
          pV.e(gV)
        } finally {
          pV.f()
        }
        return XV
      };

    function Rt(VV) {
      if (KV) {
        var XV;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) XV = VV;
        else if (qX.searchPseudoElementsFullScan) XV = VV.querySelectorAll("*");
        else {
          var PV, tV = new Set,
            pV = fV(document.styleSheets);
          try {
            for (pV.s(); !(PV = pV.n()).done;) {
              var IV = PV.value;
              try {
                var SV, gV = fV(IV.cssRules);
                try {
                  for (gV.s(); !(SV = gV.n()).done;) {
                    var jV, ZV = SV.value,
                      cV = fV(Nt(ZV.selectorText));
                    try {
                      for (cV.s(); !(jV = cV.n()).done;) {
                        var bV = jV.value;
                        tV.add(bV)
                      }
                    } catch (LV) {
                      cV.e(LV)
                    } finally {
                      cV.f()
                    }
                  }
                } catch (LV) {
                  gV.e(LV)
                } finally {
                  gV.f()
                }
              } catch (TV) {
                qX.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(IV.href, " (").concat(TV.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (LV) {
            pV.e(LV)
          } finally {
            pV.f()
          }
          if (!tV.size) return;
          var kV = Array.from(tV).join(", ");
          try {
            XV = VV.querySelectorAll(kV)
          } catch (wV) {}
        }
        return new Promise((function(VV, PV) {
          var tV = MX(XV).filter(Gt).map(qt),
            pV = jt("searchPseudoElements");
          st(), Promise.all(tV).then((function() {
            pV(), Yt(), VV()
          })).catch((function() {
            pV(), Yt(), PV()
          }))
        }))
      }
    }
    var Mt = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(VV) {
              return VV.pseudoElementsCallback = Rt, VV
            }
          }
        },
        provides: function(VV) {
          VV.pseudoElements2svg = function(VV) {
            var XV = VV.node,
              PV = void 0 === XV ? EV : XV;
            qX.searchPseudoElements && Rt(PV)
          }
        }
      },
      At = !1,
      yt = function(VV) {
        return VV.toLowerCase().split(" ").reduce((function(VV, XV) {
          var PV = XV.toLowerCase().split("-"),
            tV = PV[0],
            pV = PV.slice(1).join("-");
          if (tV && "h" === pV) return VV.flipX = !0, VV;
          if (tV && "v" === pV) return VV.flipY = !0, VV;
          if (pV = parseFloat(pV), isNaN(pV)) return VV;
          switch (tV) {
            case "grow":
              VV.size = VV.size + pV;
              break;
            case "shrink":
              VV.size = VV.size - pV;
              break;
            case "left":
              VV.x = VV.x - pV;
              break;
            case "right":
              VV.x = VV.x + pV;
              break;
            case "up":
              VV.y = VV.y - pV;
              break;
            case "down":
              VV.y = VV.y + pV;
              break;
            case "rotate":
              VV.rotate = VV.rotate + pV
          }
          return VV
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      xt = {
        mixout: function() {
          return {
            parse: {
              transform: function(VV) {
                return yt(VV)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(VV, XV) {
              var PV = XV.getAttribute("data-fa-transform");
              return PV && (VV.transform = yt(PV)), VV
            }
          }
        },
        provides: function(VV) {
          VV.generateAbstractTransformGrouping = function(VV) {
            var XV = VV.main,
              PV = VV.transform,
              tV = VV.containerWidth,
              pV = VV.iconWidth,
              fV = {
                transform: "translate(".concat(tV / 2, " 256)")
              },
              IV = "translate(".concat(32 * PV.x, ", ").concat(32 * PV.y, ") "),
              SV = "scale(".concat(PV.size / 16 * (PV.flipX ? -1 : 1), ", ").concat(PV.size / 16 * (PV.flipY ? -1 : 1), ") "),
              jV = "rotate(".concat(PV.rotate, " 0 0)"),
              ZV = {
                outer: fV,
                inner: {
                  transform: "".concat(IV, " ").concat(SV, " ").concat(jV)
                },
                path: {
                  transform: "translate(".concat(pV / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: gV({}, ZV.outer),
              children: [{
                tag: "g",
                attributes: gV({}, ZV.inner),
                children: [{
                  tag: XV.icon.tag,
                  children: XV.icon.children,
                  attributes: gV(gV({}, XV.icon.attributes), ZV.path)
                }]
              }]
            }
          }
        }
      },
      Ht = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function mt(VV) {
      var XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return VV.attributes && (VV.attributes.fill || XV) && (VV.attributes.fill = "black"), VV
    }
    var Vp = {
        hooks: function() {
          return {
            parseNodeAttributes: function(VV, XV) {
              var PV = XV.getAttribute("data-fa-mask"),
                tV = PV ? uP(PV.split(" ").map((function(VV) {
                  return VV.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return tV.prefix || (tV.prefix = dP()), VV.mask = tV, VV.maskId = XV.getAttribute("data-fa-mask-id"), VV
            }
          }
        },
        provides: function(VV) {
          VV.generateAbstractMask = function(VV) {
            var XV, PV = VV.children,
              tV = VV.attributes,
              pV = VV.main,
              fV = VV.mask,
              IV = VV.maskId,
              SV = VV.transform,
              jV = pV.width,
              ZV = pV.icon,
              cV = fV.width,
              bV = fV.icon,
              kV = function(VV) {
                var XV = VV.transform,
                  PV = VV.containerWidth,
                  tV = VV.iconWidth,
                  pV = {
                    transform: "translate(".concat(PV / 2, " 256)")
                  },
                  fV = "translate(".concat(32 * XV.x, ", ").concat(32 * XV.y, ") "),
                  IV = "scale(".concat(XV.size / 16 * (XV.flipX ? -1 : 1), ", ").concat(XV.size / 16 * (XV.flipY ? -1 : 1), ") "),
                  SV = "rotate(".concat(XV.rotate, " 0 0)");
                return {
                  outer: pV,
                  inner: {
                    transform: "".concat(fV, " ").concat(IV, " ").concat(SV)
                  },
                  path: {
                    transform: "translate(".concat(tV / 2 * -1, " -256)")
                  }
                }
              }({
                transform: SV,
                containerWidth: cV,
                iconWidth: jV
              }),
              LV = {
                tag: "rect",
                attributes: gV(gV({}, Ht), {}, {
                  fill: "white"
                })
              },
              TV = ZV.children ? {
                children: ZV.children.map(mt)
              } : {},
              wV = {
                tag: "g",
                attributes: gV({}, kV.inner),
                children: [mt(gV({
                  tag: ZV.tag,
                  attributes: gV(gV({}, ZV.attributes), kV.path)
                }, TV))]
              },
              nV = {
                tag: "g",
                attributes: gV({}, kV.outer),
                children: [wV]
              },
              eV = "mask-".concat(IV || RX()),
              sV = "clip-".concat(IV || RX()),
              YV = {
                tag: "mask",
                attributes: gV(gV({}, Ht), {}, {
                  id: eV,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [LV, nV]
              },
              UV = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: sV
                  },
                  children: (XV = bV, "g" === XV.tag ? XV.children : [XV])
                }, YV]
              };
            return PV.push(UV, {
              tag: "rect",
              attributes: gV({
                fill: "currentColor",
                "clip-path": "url(#".concat(sV, ")"),
                mask: "url(#".concat(eV, ")")
              }, Ht)
            }), {
              children: PV,
              attributes: tV
            }
          }
        }
      },
      Xp = {
        provides: function(VV) {
          var XV = !1;
          lV.matchMedia && (XV = lV.matchMedia("(prefers-reduced-motion: reduce)").matches), VV.missingIconAbstract = function() {
            var VV = [],
              PV = {
                fill: "currentColor"
              },
              tV = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            VV.push({
              tag: "path",
              attributes: gV(gV({}, PV), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var pV = gV(gV({}, tV), {}, {
                attributeName: "opacity"
              }),
              fV = {
                tag: "circle",
                attributes: gV(gV({}, PV), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return XV || fV.children.push({
              tag: "animate",
              attributes: gV(gV({}, tV), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: gV(gV({}, pV), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), VV.push(fV), VV.push({
              tag: "path",
              attributes: gV(gV({}, PV), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: XV ? [] : [{
                tag: "animate",
                attributes: gV(gV({}, pV), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), XV || VV.push({
              tag: "path",
              attributes: gV(gV({}, PV), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: gV(gV({}, pV), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: VV
            }
          }
        }
      };
    ! function(VV, XV) {
      var PV = XV.mixoutsTo;
      QP = VV, oP = {}, Object.keys(hP).forEach((function(VV) {
        -1 === qP.indexOf(VV) && delete hP[VV]
      })), QP.forEach((function(VV) {
        var XV = VV.mixout ? VV.mixout() : {};
        if (Object.keys(XV).forEach((function(VV) {
            "function" === typeof XV[VV] && (PV[VV] = XV[VV]), "object" === bV(XV[VV]) && Object.keys(XV[VV]).forEach((function(tV) {
              PV[VV] || (PV[VV] = {}), PV[VV][tV] = XV[VV][tV]
            }))
          })), VV.hooks) {
          var tV = VV.hooks();
          Object.keys(tV).forEach((function(VV) {
            oP[VV] || (oP[VV] = []), oP[VV].push(tV[VV])
          }))
        }
        VV.provides && VV.provides(hP)
      }))
    }([PP, dt, it, zt, ut, Mt, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              st(), At = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Ct(GP("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Ut && Ut.disconnect()
          },
          watch: function(VV) {
            var XV = VV.observeMutationsRoot;
            At ? Yt() : Ct(GP("mutationObserverCallbacks", {
              observeMutationsRoot: XV
            }))
          }
        }
      }
    }, xt, Vp, Xp, {
      hooks: function() {
        return {
          parseNodeAttributes: function(VV, XV) {
            var PV = XV.getAttribute("data-fa-symbol"),
              tV = null !== PV && ("" === PV || PV);
            return VV.symbol = tV, VV
          }
        }
      }
    }], {
      mixoutsTo: yP
    });
    var Pp = yP.noAuto,
      tp = yP.config,
      pp = yP.library,
      fp = yP.dom,
      Ip = yP.parse,
      Sp = yP.findIconDefinition,
      gp = yP.toHtml,
      jp = yP.icon,
      Zp = yP.layer,
      cp = yP.text,
      bp = yP.counter
  },
  8252: VV => {
    VV.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);