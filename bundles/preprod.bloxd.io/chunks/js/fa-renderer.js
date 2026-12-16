/*! For license information please see kqlyxh.fa-renderer.f24142a4.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  10069: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      FontAwesomeIcon: () => cI
    });
    var pI = iI(10061),
      rI = iI(8036),
      mI = iI.n(rI),
      EI = iI(66);

    function gI(II, JI) {
      (null == JI || JI > II.length) && (JI = II.length);
      for (var iI = 0, pI = Array(JI); iI < JI; iI++) pI[iI] = II[iI];
      return pI
    }

    function wI(II, JI, iI) {
      return (JI = function(II) {
        var JI = function(II, JI) {
          if ("object" != typeof II || !II) return II;
          var iI = II[Symbol.toPrimitive];
          if (void 0 !== iI) {
            var pI = iI.call(II, JI || "default");
            if ("object" != typeof pI) return pI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JI ? String : Number)(II)
        }(II, "string");
        return "symbol" == typeof JI ? JI : JI + ""
      }(JI)) in II ? Object.defineProperty(II, JI, {
        value: iI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[JI] = iI, II
    }

    function MI(II, JI) {
      var iI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var pI = Object.getOwnPropertySymbols(II);
        JI && (pI = pI.filter((function(JI) {
          return Object.getOwnPropertyDescriptor(II, JI).enumerable
        }))), iI.push.apply(iI, pI)
      }
      return iI
    }

    function uI(II) {
      for (var JI = 1; JI < arguments.length; JI++) {
        var iI = null != arguments[JI] ? arguments[JI] : {};
        JI % 2 ? MI(Object(iI), !0).forEach((function(JI) {
          wI(II, JI, iI[JI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : MI(Object(iI)).forEach((function(JI) {
          Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
        }))
      }
      return II
    }

    function xI(II, JI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, JI) {
        var iI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != iI) {
          var pI, rI, mI, EI, gI = [],
            wI = !0,
            MI = !1;
          try {
            if (mI = (iI = iI.call(II)).next, 0 === JI) {
              if (Object(iI) !== iI) return;
              wI = !1
            } else
              for (; !(wI = (pI = mI.call(iI)).done) && (gI.push(pI.value), gI.length !== JI); wI = !0);
          } catch (II) {
            MI = !0, rI = II
          } finally {
            try {
              if (!wI && null != iI.return && (EI = iI.return(), Object(EI) !== EI)) return
            } finally {
              if (MI) throw rI
            }
          }
          return gI
        }
      }(II, JI) || PI(II, JI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kI(II) {
      return function(II) {
        if (Array.isArray(II)) return gI(II)
      }(II) || function(II) {
        if ("undefined" != typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || PI(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eI(II) {
      return eI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, eI(II)
    }

    function PI(II, JI) {
      if (II) {
        if ("string" == typeof II) return gI(II, JI);
        var iI = {}.toString.call(II).slice(8, -1);
        return "Object" === iI && II.constructor && (iI = II.constructor.name), "Map" === iI || "Set" === iI ? Array.from(II) : "Arguments" === iI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iI) ? gI(II, JI) : void 0
      }
    }
    var DI;
    try {
      var LI = iI(10078);
      DI = LI.version
    } catch (CI) {
      DI = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function XI(II) {
      var JI = II.beat,
        iI = II.fade,
        pI = II.beatFade,
        rI = II.bounce,
        mI = II.shake,
        EI = II.flash,
        gI = II.spin,
        MI = II.spinPulse,
        uI = II.spinReverse,
        kI = II.pulse,
        eI = II.fixedWidth,
        PI = II.inverse,
        LI = II.border,
        XI = II.listItem,
        HI = II.flip,
        qI = II.size,
        hI = II.rotation,
        ZI = II.pull,
        KI = II.swapOpacity,
        yI = II.rotateBy,
        cI = II.widthAuto,
        nI = function(II, JI) {
          for (var iI = xI(II.split("-"), 2), pI = iI[0], rI = iI[1], mI = xI(JI.split("-"), 2), EI = mI[0], gI = mI[1], wI = pI.split("."), MI = EI.split("."), uI = 0; uI < Math.max(wI.length, MI.length); uI++) {
            var kI = wI[uI] || "0",
              eI = MI[uI] || "0",
              PI = parseInt(kI, 10),
              DI = parseInt(eI, 10);
            if (PI !== DI) return PI > DI
          }
          for (var LI = 0; LI < Math.max(wI.length, MI.length); LI++) {
            var XI = wI[LI] || "0",
              HI = MI[LI] || "0";
            if (XI !== HI && XI.length !== HI.length) return XI.length < HI.length
          }
          return !(rI && !gI)
        }(DI, "7.0.0"),
        CI = wI(wI(wI(wI(wI(wI({
          "fa-beat": JI,
          "fa-fade": iI,
          "fa-beat-fade": pI,
          "fa-bounce": rI,
          "fa-shake": mI,
          "fa-flash": EI,
          "fa-spin": gI,
          "fa-spin-reverse": uI,
          "fa-spin-pulse": MI,
          "fa-pulse": kI,
          "fa-fw": eI,
          "fa-inverse": PI,
          "fa-border": LI,
          "fa-li": XI,
          "fa-flip": !0 === HI,
          "fa-flip-horizontal": "horizontal" === HI || "both" === HI,
          "fa-flip-vertical": "vertical" === HI || "both" === HI
        }, "fa-".concat(qI), "undefined" !== typeof qI && null !== qI), "fa-rotate-".concat(hI), "undefined" !== typeof hI && null !== hI && 0 !== hI), "fa-pull-".concat(ZI), "undefined" !== typeof ZI && null !== ZI), "fa-swap-opacity", KI), "fa-rotate-by", nI && yI), "fa-width-auto", nI && cI);
      return Object.keys(CI).map((function(II) {
        return CI[II] ? II : null
      })).filter((function(II) {
        return II
      }))
    }

    function HI(II) {
      return JI = II, (JI -= 0) === JI ? II : (II = II.replace(/[\-_\s]+(.)?/g, (function(II, JI) {
        return JI ? JI.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + II.substr(1);
      var JI
    }
    var qI = ["style"];
    var hI = !1;
    try {
      hI = !0
    } catch (CI) {}

    function ZI(II) {
      return II && "object" === eI(II) && II.prefix && II.iconName && II.icon ? II : pI.parse.icon ? pI.parse.icon(II) : null === II ? null : II && "object" === eI(II) && II.prefix && II.iconName ? II : Array.isArray(II) && 2 === II.length ? {
        prefix: II[0],
        iconName: II[1]
      } : "string" === typeof II ? {
        prefix: "fas",
        iconName: II
      } : void 0
    }

    function KI(II, JI) {
      return Array.isArray(JI) && JI.length > 0 || !Array.isArray(JI) && JI ? wI({}, II, JI) : {}
    }
    var yI = {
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
      cI = EI.forwardRef((function(II, JI) {
        var iI = uI(uI({}, yI), II),
          rI = iI.icon,
          mI = iI.mask,
          EI = iI.symbol,
          gI = iI.className,
          wI = iI.title,
          MI = iI.titleId,
          xI = iI.maskId,
          eI = ZI(rI),
          PI = KI("classes", [].concat(kI(XI(iI)), kI((gI || "").split(" ")))),
          DI = KI("transform", "string" === typeof iI.transform ? pI.parse.transform(iI.transform) : iI.transform),
          LI = KI("mask", ZI(mI)),
          HI = (0, pI.icon)(eI, uI(uI(uI(uI({}, PI), DI), LI), {}, {
            symbol: EI,
            title: wI,
            titleId: MI,
            maskId: xI
          }));
        if (!HI) return function() {
          var II;
          !hI && console && "function" === typeof console.error && (II = console).error.apply(II, arguments)
        }("Could not find icon", eI), null;
        var qI = HI.abstract,
          cI = {
            ref: JI
          };
        return Object.keys(iI).forEach((function(II) {
          yI.hasOwnProperty(II) || (cI[II] = iI[II])
        })), nI(qI[0], cI)
      }));
    cI.displayName = "FontAwesomeIcon", cI.propTypes = {
      beat: mI().bool,
      border: mI().bool,
      beatFade: mI().bool,
      bounce: mI().bool,
      className: mI().string,
      fade: mI().bool,
      flash: mI().bool,
      mask: mI().oneOfType([mI().object, mI().array, mI().string]),
      maskId: mI().string,
      fixedWidth: mI().bool,
      inverse: mI().bool,
      flip: mI().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: mI().oneOfType([mI().object, mI().array, mI().string]),
      listItem: mI().bool,
      pull: mI().oneOf(["right", "left"]),
      pulse: mI().bool,
      rotation: mI().oneOf([0, 90, 180, 270]),
      rotateBy: mI().bool,
      shake: mI().bool,
      size: mI().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: mI().bool,
      spinPulse: mI().bool,
      spinReverse: mI().bool,
      symbol: mI().oneOfType([mI().bool, mI().string]),
      title: mI().string,
      titleId: mI().string,
      transform: mI().oneOfType([mI().string, mI().object]),
      swapOpacity: mI().bool,
      widthAuto: mI().bool
    };
    var nI = function II(JI, iI) {
      var pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof iI) return iI;
      var rI = (iI.children || []).map((function(iI) {
          return II(JI, iI)
        })),
        mI = Object.keys(iI.attributes || {}).reduce((function(II, JI) {
          var pI = iI.attributes[JI];
          switch (JI) {
            case "class":
              II.attrs.className = pI, delete iI.attributes.class;
              break;
            case "style":
              II.attrs.style = pI.split(";").map((function(II) {
                return II.trim()
              })).filter((function(II) {
                return II
              })).reduce((function(II, JI) {
                var iI, pI = JI.indexOf(":"),
                  rI = HI(JI.slice(0, pI)),
                  mI = JI.slice(pI + 1).trim();
                return rI.startsWith("webkit") ? II[(iI = rI, iI.charAt(0).toUpperCase() + iI.slice(1))] = mI : II[rI] = mI, II
              }), {});
              break;
            default:
              0 === JI.indexOf("aria-") || 0 === JI.indexOf("data-") ? II.attrs[JI.toLowerCase()] = pI : II.attrs[HI(JI)] = pI
          }
          return II
        }), {
          attrs: {}
        }),
        EI = pI.style,
        gI = void 0 === EI ? {} : EI,
        wI = function(II, JI) {
          if (null == II) return {};
          var iI, pI, rI = function(II, JI) {
            if (null == II) return {};
            var iI = {};
            for (var pI in II)
              if ({}.hasOwnProperty.call(II, pI)) {
                if (-1 !== JI.indexOf(pI)) continue;
                iI[pI] = II[pI]
              } return iI
          }(II, JI);
          if (Object.getOwnPropertySymbols) {
            var mI = Object.getOwnPropertySymbols(II);
            for (pI = 0; pI < mI.length; pI++) iI = mI[pI], -1 === JI.indexOf(iI) && {}.propertyIsEnumerable.call(II, iI) && (rI[iI] = II[iI])
          }
          return rI
        }(pI, qI);
      return mI.attrs.style = uI(uI({}, mI.attrs.style), gI), JI.apply(void 0, [iI.tag, uI(uI({}, mI.attrs), wI)].concat(kI(rI)))
    }.bind(null, EI.createElement)
  },
  8038: (II, JI, iI) => {
    var pI = iI(8047);

    function rI() {}

    function mI() {}
    mI.resetWarningCache = rI, II.exports = function() {
      function II(II, JI, iI, rI, mI, EI) {
        if (EI !== pI) {
          var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gI.name = "Invariant Violation", gI
        }
      }

      function JI() {
        return II
      }
      II.isRequired = II;
      var iI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: JI,
        element: II,
        elementType: II,
        instanceOf: JI,
        node: II,
        objectOf: JI,
        oneOf: JI,
        oneOfType: JI,
        shape: JI,
        exact: JI,
        checkPropTypes: mI,
        resetWarningCache: rI
      };
      return iI.PropTypes = iI, iI
    }
  },
  8036: (II, JI, iI) => {
    II.exports = iI(8038)()
  },
  8047: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10061: (II, JI, iI) => {
    function pI(II, JI) {
      (null == JI || JI > II.length) && (JI = II.length);
      for (var iI = 0, pI = Array(JI); iI < JI; iI++) pI[iI] = II[iI];
      return pI
    }

    function rI(II, JI) {
      for (var iI = 0; iI < JI.length; iI++) {
        var pI = JI[iI];
        pI.enumerable = pI.enumerable || !1, pI.configurable = !0, "value" in pI && (pI.writable = !0), Object.defineProperty(II, xI(pI.key), pI)
      }
    }

    function mI(II, JI) {
      var iI = "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
      if (!iI) {
        if (Array.isArray(II) || (iI = eI(II)) || JI && II && "number" == typeof II.length) {
          iI && (II = iI);
          var pI = 0,
            rI = function() {};
          return {
            s: rI,
            n: function() {
              return pI >= II.length ? {
                done: !0
              } : {
                done: !1,
                value: II[pI++]
              }
            },
            e: function(II) {
              throw II
            },
            f: rI
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var mI, EI = !0,
        gI = !1;
      return {
        s: function() {
          iI = iI.call(II)
        },
        n: function() {
          var II = iI.next();
          return EI = II.done, II
        },
        e: function(II) {
          gI = !0, mI = II
        },
        f: function() {
          try {
            EI || null == iI.return || iI.return()
          } finally {
            if (gI) throw mI
          }
        }
      }
    }

    function EI(II, JI, iI) {
      return (JI = xI(JI)) in II ? Object.defineProperty(II, JI, {
        value: iI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[JI] = iI, II
    }

    function gI(II, JI) {
      var iI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var pI = Object.getOwnPropertySymbols(II);
        JI && (pI = pI.filter((function(JI) {
          return Object.getOwnPropertyDescriptor(II, JI).enumerable
        }))), iI.push.apply(iI, pI)
      }
      return iI
    }

    function wI(II) {
      for (var JI = 1; JI < arguments.length; JI++) {
        var iI = null != arguments[JI] ? arguments[JI] : {};
        JI % 2 ? gI(Object(iI), !0).forEach((function(JI) {
          EI(II, JI, iI[JI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : gI(Object(iI)).forEach((function(JI) {
          Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
        }))
      }
      return II
    }

    function MI(II, JI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, JI) {
        var iI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != iI) {
          var pI, rI, mI, EI, gI = [],
            wI = !0,
            MI = !1;
          try {
            if (mI = (iI = iI.call(II)).next, 0 === JI) {
              if (Object(iI) !== iI) return;
              wI = !1
            } else
              for (; !(wI = (pI = mI.call(iI)).done) && (gI.push(pI.value), gI.length !== JI); wI = !0);
          } catch (II) {
            MI = !0, rI = II
          } finally {
            try {
              if (!wI && null != iI.return && (EI = iI.return(), Object(EI) !== EI)) return
            } finally {
              if (MI) throw rI
            }
          }
          return gI
        }
      }(II, JI) || eI(II, JI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uI(II) {
      return function(II) {
        if (Array.isArray(II)) return pI(II)
      }(II) || function(II) {
        if ("undefined" != typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || eI(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xI(II) {
      var JI = function(II, JI) {
        if ("object" != typeof II || !II) return II;
        var iI = II[Symbol.toPrimitive];
        if (void 0 !== iI) {
          var pI = iI.call(II, JI || "default");
          if ("object" != typeof pI) return pI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JI ? String : Number)(II)
      }(II, "string");
      return "symbol" == typeof JI ? JI : JI + ""
    }

    function kI(II) {
      return kI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, kI(II)
    }

    function eI(II, JI) {
      if (II) {
        if ("string" == typeof II) return pI(II, JI);
        var iI = {}.toString.call(II).slice(8, -1);
        return "Object" === iI && II.constructor && (iI = II.constructor.name), "Map" === iI || "Set" === iI ? Array.from(II) : "Arguments" === iI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iI) ? pI(II, JI) : void 0
      }
    }
    iI.r(JI), iI.d(JI, {
      api: () => zi,
      config: () => mr,
      counter: () => Pr,
      dom: () => gr,
      findIconDefinition: () => Mr,
      icon: () => xr,
      layer: () => kr,
      library: () => Er,
      noAuto: () => rr,
      parse: () => wr,
      text: () => er,
      toHtml: () => ur
    });
    var PI = function() {},
      DI = {},
      LI = {},
      XI = null,
      HI = {
        mark: PI,
        measure: PI
      };
    try {
      "undefined" !== typeof window && (DI = window), "undefined" !== typeof document && (LI = document), "undefined" !== typeof MutationObserver && (XI = MutationObserver), "undefined" !== typeof performance && (HI = performance)
    } catch (aI) {}
    var qI, hI, ZI = (DI.navigator || {}).userAgent,
      KI = void 0 === ZI ? "" : ZI,
      yI = DI,
      cI = LI,
      nI = XI,
      CI = HI,
      FI = (yI.document, !!cI.documentElement && !!cI.head && "function" === typeof cI.addEventListener && "function" === typeof cI.createElement),
      NI = ~KI.indexOf("MSIE") || ~KI.indexOf("Trident/"),
      AI = {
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
      VI = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      bI = "classic",
      WI = "duotone",
      GI = "sharp",
      jI = "sharp-duotone",
      oI = "chisel",
      fI = "etch",
      sI = "graphite",
      tI = "jelly",
      SI = "jelly-duo",
      TI = "jelly-fill",
      dI = "notdog",
      aI = "notdog-duo",
      OI = "slab",
      YI = "slab-press",
      RI = "thumbprint",
      QI = "utility",
      UI = "utility-duo",
      lI = "utility-fill",
      vI = "whiteboard",
      zI = [bI, WI, GI, jI, oI, fI, sI, tI, SI, TI, dI, aI, OI, YI, RI, QI, UI, lI, vI],
      BI = (EI(EI(EI(EI(EI(EI(EI(EI(EI(EI(qI = {}, bI, "Classic"), WI, "Duotone"), GI, "Sharp"), jI, "Sharp Duotone"), oI, "Chisel"), fI, "Etch"), sI, "Graphite"), tI, "Jelly"), SI, "Jelly Duo"), TI, "Jelly Fill"), EI(EI(EI(EI(EI(EI(EI(EI(EI(qI, dI, "Notdog"), aI, "Notdog Duo"), OI, "Slab"), YI, "Slab Press"), RI, "Thumbprint"), QI, "Utility"), UI, "Utility Duo"), lI, "Utility Fill"), vI, "Whiteboard"), new Map([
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
      IJ = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      JJ = {
        fak: "kit",
        "fa-kit": "kit"
      },
      iJ = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      pJ = (EI(EI({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      rJ = {
        "kit-duotone": "fakd"
      },
      mJ = "duotone-group",
      EJ = "swap-opacity",
      gJ = "primary",
      wJ = "secondary",
      MJ = (EI(EI(EI(EI(EI(EI(EI(EI(EI(EI(hI = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), EI(EI(EI(EI(EI(EI(EI(EI(EI(hI, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), EI(EI({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      uJ = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      xJ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      kJ = xJ.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      eJ = [].concat(uI(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", mJ, EJ, gJ, wJ]).concat(xJ.map((function(II) {
        return "".concat(II, "x")
      }))).concat(kJ.map((function(II) {
        return "w-".concat(II)
      }))),
      PJ = "___FONT_AWESOME___",
      DJ = "svg-inline--fa",
      LJ = "data-fa-i2svg",
      XJ = "data-fa-pseudo-element",
      HJ = "data-prefix",
      qJ = "data-icon",
      hJ = "fontawesome-i2svg",
      ZJ = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      KJ = ["::before", "::after", ":before", ":after"],
      yJ = function() {
        try {
          return !0
        } catch (II) {
          return !1
        }
      }();

    function cJ(II) {
      return new Proxy(II, {
        get: function(II, JI) {
          return JI in II ? II[JI] : II[bI]
        }
      })
    }
    var nJ = wI({}, AI);
    nJ[bI] = wI(wI(wI(wI({}, {
      "fa-duotone": "duotone"
    }), AI[bI]), JJ), iJ);
    var CJ = cJ(nJ),
      FJ = wI({}, {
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
    FJ[bI] = wI(wI(wI(wI({}, {
      duotone: "fad"
    }), FJ[bI]), pJ), rJ);
    var NJ = cJ(FJ),
      AJ = wI({}, MJ);
    AJ[bI] = wI(wI({}, AJ[bI]), {
      fak: "fa-kit"
    });
    var VJ = cJ(AJ),
      bJ = wI({}, {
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
    bJ[bI] = wI(wI({}, bJ[bI]), {
      "fa-kit": "fak"
    });
    cJ(bJ);
    var WJ = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      GJ = "fa-layers-text",
      jJ = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      oJ = (cJ(wI({}, {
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
      fJ = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      sJ = [].concat(uI(["kit"]), uI(eJ)),
      tJ = yI.FontAwesomeConfig || {};
    if (cI && "function" === typeof cI.querySelector) {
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
        var JI = MI(II, 2),
          iI = JI[0],
          pI = JI[1],
          rI = function(II) {
            return "" === II || "false" !== II && ("true" === II || II)
          }(function(II) {
            var JI = cI.querySelector("script[" + II + "]");
            if (JI) return JI.getAttribute(II)
          }(iI));
        void 0 !== rI && null !== rI && (tJ[pI] = rI)
      }))
    }
    var SJ = {
      styleDefault: "solid",
      familyDefault: bI,
      cssPrefix: "fa",
      replacementClass: DJ,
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
    tJ.familyPrefix && (tJ.cssPrefix = tJ.familyPrefix);
    var TJ = wI(wI({}, SJ), tJ);
    TJ.autoReplaceSvg || (TJ.observeMutations = !1);
    var dJ = {};
    Object.keys(SJ).forEach((function(II) {
      Object.defineProperty(dJ, II, {
        enumerable: !0,
        set: function(JI) {
          TJ[II] = JI, aJ.forEach((function(II) {
            return II(dJ)
          }))
        },
        get: function() {
          return TJ[II]
        }
      })
    })), Object.defineProperty(dJ, "familyPrefix", {
      enumerable: !0,
      set: function(II) {
        TJ.cssPrefix = II, aJ.forEach((function(II) {
          return II(dJ)
        }))
      },
      get: function() {
        return TJ.cssPrefix
      }
    }), yI.FontAwesomeConfig = dJ;
    var aJ = [];
    var OJ = 16,
      YJ = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function RJ() {
      for (var II = 12, JI = ""; II-- > 0;) JI += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return JI
    }

    function QJ(II) {
      for (var JI = [], iI = (II || []).length >>> 0; iI--;) JI[iI] = II[iI];
      return JI
    }

    function UJ(II) {
      return II.classList ? QJ(II.classList) : (II.getAttribute("class") || "").split(" ").filter((function(II) {
        return II
      }))
    }

    function lJ(II) {
      return "".concat(II).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function vJ(II) {
      return Object.keys(II || {}).reduce((function(JI, iI) {
        return JI + "".concat(iI, ": ").concat(II[iI].trim(), ";")
      }), "")
    }

    function zJ(II) {
      return II.size !== YJ.size || II.x !== YJ.x || II.y !== YJ.y || II.rotate !== YJ.rotate || II.flipX || II.flipY
    }

    function BJ() {
      var II = "fa",
        JI = DJ,
        iI = dJ.cssPrefix,
        pI = dJ.replacementClass,
        rI = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (iI !== II || pI !== JI) {
        var mI = new RegExp("\\.".concat(II, "\\-"), "g"),
          EI = new RegExp("\\--".concat(II, "\\-"), "g"),
          gI = new RegExp("\\.".concat(JI), "g");
        rI = rI.replace(mI, ".".concat(iI, "-")).replace(EI, "--".concat(iI, "-")).replace(gI, ".".concat(pI))
      }
      return rI
    }
    var Ii = !1;

    function Ji() {
      dJ.autoAddCss && !Ii && (! function(II) {
        if (II && FI) {
          var JI = cI.createElement("style");
          JI.setAttribute("type", "text/css"), JI.innerHTML = II;
          for (var iI = cI.head.childNodes, pI = null, rI = iI.length - 1; rI > -1; rI--) {
            var mI = iI[rI],
              EI = (mI.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(EI) > -1 && (pI = mI)
          }
          cI.head.insertBefore(JI, pI)
        }
      }(BJ()), Ii = !0)
    }
    var ii = {
        mixout: function() {
          return {
            dom: {
              css: BJ,
              insertCss: Ji
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Ji()
            },
            beforeI2svg: function() {
              Ji()
            }
          }
        }
      },
      ri = yI || {};
    ri[PJ] || (ri[PJ] = {}), ri[PJ].styles || (ri[PJ].styles = {}), ri[PJ].hooks || (ri[PJ].hooks = {}), ri[PJ].shims || (ri[PJ].shims = []);
    var mi = ri[PJ],
      Ei = [],
      gi = function() {
        cI.removeEventListener("DOMContentLoaded", gi), wi = 1, Ei.map((function(II) {
          return II()
        }))
      },
      wi = !1;

    function Mi(II) {
      var JI = II.tag,
        iI = II.attributes,
        pI = void 0 === iI ? {} : iI,
        rI = II.children,
        mI = void 0 === rI ? [] : rI;
      return "string" === typeof II ? lJ(II) : "<".concat(JI, " ").concat(function(II) {
        return Object.keys(II || {}).reduce((function(JI, iI) {
          return JI + "".concat(iI, '="').concat(lJ(II[iI]), '" ')
        }), "").trim()
      }(pI), ">").concat(mI.map(Mi).join(""), "</").concat(JI, ">")
    }

    function ui(II, JI, iI) {
      if (II && II[JI] && II[JI][iI]) return {
        prefix: JI,
        iconName: iI,
        icon: II[JI][iI]
      }
    }
    FI && ((wi = (cI.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(cI.readyState)) || cI.addEventListener("DOMContentLoaded", gi));
    var xi = function(II, JI, iI, pI) {
      var rI, mI, EI, gI = Object.keys(II),
        wI = gI.length,
        MI = void 0 !== pI ? function(II, JI) {
          return function(iI, pI, rI, mI) {
            return II.call(JI, iI, pI, rI, mI)
          }
        }(JI, pI) : JI;
      for (void 0 === iI ? (rI = 1, EI = II[gI[0]]) : (rI = 0, EI = iI); rI < wI; rI++) EI = MI(EI, II[mI = gI[rI]], mI, II);
      return EI
    };

    function ki(II) {
      return 1 !== uI(II).length ? null : II.codePointAt(0).toString(16)
    }

    function ei(II) {
      return Object.keys(II).reduce((function(JI, iI) {
        var pI = II[iI];
        return !!pI.icon ? JI[pI.iconName] = pI.icon : JI[iI] = pI, JI
      }), {})
    }

    function Pi(II, JI) {
      var iI = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        pI = void 0 !== iI && iI,
        rI = ei(JI);
      "function" !== typeof mi.hooks.addPack || pI ? mi.styles[II] = wI(wI({}, mi.styles[II] || {}), rI) : mi.hooks.addPack(II, ei(JI)), "fas" === II && Pi("fa", JI)
    }
    var Di = mi.styles,
      Li = mi.shims,
      Xi = Object.keys(VJ),
      Hi = Xi.reduce((function(II, JI) {
        return II[JI] = Object.keys(VJ[JI]), II
      }), {}),
      qi = null,
      Zi = {},
      Ki = {},
      yi = {},
      ci = {},
      ni = {};

    function Ci(II, JI) {
      var iI, pI = JI.split("-"),
        rI = pI[0],
        mI = pI.slice(1).join("-");
      return rI !== II || "" === mI || (iI = mI, ~sJ.indexOf(iI)) ? null : mI
    }
    var Fi, Ni = function() {
      var II = function(II) {
        return xi(Di, (function(JI, iI, pI) {
          return JI[pI] = xi(iI, II, {}), JI
        }), {})
      };
      Zi = II((function(II, JI, iI) {
        (JI[3] && (II[JI[3]] = iI), JI[2]) && JI[2].filter((function(II) {
          return "number" === typeof II
        })).forEach((function(JI) {
          II[JI.toString(16)] = iI
        }));
        return II
      })), Ki = II((function(II, JI, iI) {
        (II[iI] = iI, JI[2]) && JI[2].filter((function(II) {
          return "string" === typeof II
        })).forEach((function(JI) {
          II[JI] = iI
        }));
        return II
      })), ni = II((function(II, JI, iI) {
        var pI = JI[2];
        return II[iI] = iI, pI.forEach((function(JI) {
          II[JI] = iI
        })), II
      }));
      var JI = "far" in Di || dJ.autoFetchSvg,
        iI = xi(Li, (function(II, iI) {
          var pI = iI[0],
            rI = iI[1],
            mI = iI[2];
          return "far" !== rI || JI || (rI = "fas"), "string" === typeof pI && (II.names[pI] = {
            prefix: rI,
            iconName: mI
          }), "number" === typeof pI && (II.unicodes[pI.toString(16)] = {
            prefix: rI,
            iconName: mI
          }), II
        }), {
          names: {},
          unicodes: {}
        });
      yi = iI.names, ci = iI.unicodes, qi = Gi(dJ.styleDefault, {
        family: dJ.familyDefault
      })
    };

    function Ai(II, JI) {
      return (Zi[II] || {})[JI]
    }

    function Vi(II, JI) {
      return (ni[II] || {})[JI]
    }

    function bi(II) {
      return yi[II] || {
        prefix: null,
        iconName: null
      }
    }

    function Wi() {
      return qi
    }
    Fi = function(II) {
      qi = Gi(II.styleDefault, {
        family: dJ.familyDefault
      })
    }, aJ.push(Fi), Ni();

    function Gi(II) {
      var JI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        iI = void 0 === JI ? bI : JI,
        pI = CJ[iI][II];
      if (iI === WI && !II) return "fad";
      var rI = NJ[iI][II] || NJ[iI][pI],
        mI = II in mi.styles ? II : null;
      return rI || mI || null
    }

    function ji(II) {
      return II.sort().filter((function(II, JI, iI) {
        return iI.indexOf(II) === JI
      }))
    }
    var oi = uJ.concat(IJ);

    function fi(II) {
      var JI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        iI = void 0 !== JI && JI,
        pI = null,
        rI = ji(II.filter((function(II) {
          return oi.includes(II)
        }))),
        mI = ji(II.filter((function(II) {
          return !oi.includes(II)
        }))),
        EI = MI(rI.filter((function(II) {
          return pI = II, !VI.includes(II)
        })), 1)[0],
        gI = void 0 === EI ? null : EI,
        uI = function(II) {
          var JI = bI,
            iI = Xi.reduce((function(II, JI) {
              return II[JI] = "".concat(dJ.cssPrefix, "-").concat(JI), II
            }), {});
          return zI.forEach((function(pI) {
            (II.includes(iI[pI]) || II.some((function(II) {
              return Hi[pI].includes(II)
            }))) && (JI = pI)
          })), JI
        }(rI),
        xI = wI(wI({}, function(II) {
          var JI = [],
            iI = null;
          return II.forEach((function(II) {
            var pI = Ci(dJ.cssPrefix, II);
            pI ? iI = pI : II && JI.push(II)
          })), {
            iconName: iI,
            rest: JI
          }
        }(mI)), {}, {
          prefix: Gi(gI, {
            family: uI
          })
        });
      return wI(wI(wI({}, xI), function(II) {
        var JI = II.values,
          iI = II.family,
          pI = II.canonical,
          rI = II.givenPrefix,
          mI = void 0 === rI ? "" : rI,
          EI = II.styles,
          gI = void 0 === EI ? {} : EI,
          wI = II.config,
          MI = void 0 === wI ? {} : wI,
          uI = iI === WI,
          xI = JI.includes("fa-duotone") || JI.includes("fad"),
          kI = "duotone" === MI.familyDefault,
          eI = "fad" === pI.prefix || "fa-duotone" === pI.prefix;
        !uI && (xI || kI || eI) && (pI.prefix = "fad");
        (JI.includes("fa-brands") || JI.includes("fab")) && (pI.prefix = "fab");
        if (!pI.prefix && si.includes(iI)) {
          if (Object.keys(gI).find((function(II) {
              return ti.includes(II)
            })) || MI.autoFetchSvg) {
            var PI = BI.get(iI).defaultShortPrefixId;
            pI.prefix = PI, pI.iconName = Vi(pI.prefix, pI.iconName) || pI.iconName
          }
        }
        "fa" !== pI.prefix && "fa" !== mI || (pI.prefix = Wi() || "fas");
        return pI
      }({
        values: II,
        family: uI,
        styles: Di,
        config: dJ,
        canonical: xI,
        givenPrefix: pI
      })), function(II, JI, iI) {
        var pI = iI.prefix,
          rI = iI.iconName;
        if (II || !pI || !rI) return {
          prefix: pI,
          iconName: rI
        };
        var mI = "fa" === JI ? bi(rI) : {},
          EI = Vi(pI, rI);
        rI = mI.iconName || EI || rI, "far" !== (pI = mI.prefix || pI) || Di.far || !Di.fas || dJ.autoFetchSvg || (pI = "fas");
        return {
          prefix: pI,
          iconName: rI
        }
      }(iI, pI, xI))
    }
    var si = zI.filter((function(II) {
        return II !== bI || II !== WI
      })),
      ti = Object.keys(MJ).filter((function(II) {
        return II !== bI
      })).map((function(II) {
        return Object.keys(MJ[II])
      })).flat();
    var Si = function() {
        return function(II, JI, iI) {
          return JI && rI(II.prototype, JI), iI && rI(II, iI), Object.defineProperty(II, "prototype", {
            writable: !1
          }), II
        }((function II() {
          ! function(II, JI) {
            if (!(II instanceof JI)) throw new TypeError("Cannot call a class as a function")
          }(this, II), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var II = this, JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
            var rI = iI.reduce(this._pullDefinitions, {});
            Object.keys(rI).forEach((function(JI) {
              II.definitions[JI] = wI(wI({}, II.definitions[JI] || {}), rI[JI]), Pi(JI, rI[JI]);
              var iI = VJ[bI][JI];
              iI && Pi(iI, rI[JI]), Ni()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(II, JI) {
            var iI = JI.prefix && JI.iconName && JI.icon ? {
              0: JI
            } : JI;
            return Object.keys(iI).map((function(JI) {
              var pI = iI[JI],
                rI = pI.prefix,
                mI = pI.iconName,
                EI = pI.icon,
                gI = EI[2];
              II[rI] || (II[rI] = {}), gI.length > 0 && gI.forEach((function(JI) {
                "string" === typeof JI && (II[rI][JI] = EI)
              })), II[rI][mI] = EI
            })), II
          }
        }])
      }(),
      Ti = [],
      di = {},
      ai = {},
      Oi = Object.keys(ai);

    function Yi(II, JI) {
      for (var iI = arguments.length, pI = new Array(iI > 2 ? iI - 2 : 0), rI = 2; rI < iI; rI++) pI[rI - 2] = arguments[rI];
      return (di[II] || []).forEach((function(II) {
        JI = II.apply(null, [JI].concat(pI))
      })), JI
    }

    function Ri(II) {
      for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
      (di[II] || []).forEach((function(II) {
        II.apply(null, iI)
      }))
    }

    function Qi() {
      var II = arguments[0],
        JI = Array.prototype.slice.call(arguments, 1);
      return ai[II] ? ai[II].apply(null, JI) : void 0
    }

    function Ui(II) {
      "fa" === II.prefix && (II.prefix = "fas");
      var JI = II.iconName,
        iI = II.prefix || Wi();
      if (JI) return JI = Vi(iI, JI) || JI, ui(li.definitions, iI, JI) || ui(mi.styles, iI, JI)
    }
    var li = new Si,
      vi = {
        i2svg: function() {
          var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return FI ? (Ri("beforeI2svg", II), Qi("pseudoElements2svg", II), Qi("i2svg", II)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var II, JI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            iI = JI.autoReplaceSvgRoot;
          !1 === dJ.autoReplaceSvg && (dJ.autoReplaceSvg = !0), dJ.observeMutations = !0, II = function() {
            Bi({
              autoReplaceSvgRoot: iI
            }), Ri("watch", JI)
          }, FI && (wi ? setTimeout(II, 0) : Ei.push(II))
        }
      },
      zi = {
        noAuto: function() {
          dJ.autoReplaceSvg = !1, dJ.observeMutations = !1, Ri("noAuto")
        },
        config: dJ,
        dom: vi,
        parse: {
          icon: function(II) {
            if (null === II) return null;
            if ("object" === kI(II) && II.prefix && II.iconName) return {
              prefix: II.prefix,
              iconName: Vi(II.prefix, II.iconName) || II.iconName
            };
            if (Array.isArray(II) && 2 === II.length) {
              var JI = 0 === II[1].indexOf("fa-") ? II[1].slice(3) : II[1],
                iI = Gi(II[0]);
              return {
                prefix: iI,
                iconName: Vi(iI, JI) || JI
              }
            }
            if ("string" === typeof II && (II.indexOf("".concat(dJ.cssPrefix, "-")) > -1 || II.match(WJ))) {
              var pI = fi(II.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: pI.prefix || Wi(),
                iconName: Vi(pI.prefix, pI.iconName) || pI.iconName
              }
            }
            if ("string" === typeof II) {
              var rI = Wi();
              return {
                prefix: rI,
                iconName: Vi(rI, II) || II
              }
            }
          }
        },
        library: li,
        findIconDefinition: Ui,
        toHtml: Mi
      },
      Bi = function() {
        var II = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          JI = void 0 === II ? cI : II;
        (Object.keys(mi.styles).length > 0 || dJ.autoFetchSvg) && FI && dJ.autoReplaceSvg && zi.dom.i2svg({
          node: JI
        })
      };

    function Ip(II, JI) {
      return Object.defineProperty(II, "abstract", {
        get: JI
      }), Object.defineProperty(II, "html", {
        get: function() {
          return II.abstract.map((function(II) {
            return Mi(II)
          }))
        }
      }), Object.defineProperty(II, "node", {
        get: function() {
          if (FI) {
            var JI = cI.createElement("div");
            return JI.innerHTML = II.html, JI.children
          }
        }
      }), II
    }

    function Jp(II) {
      var JI = II.icons,
        iI = JI.main,
        pI = JI.mask,
        rI = II.prefix,
        mI = II.iconName,
        EI = II.transform,
        gI = II.symbol,
        MI = II.maskId,
        uI = II.extra,
        xI = II.watchable,
        kI = void 0 !== xI && xI,
        eI = pI.found ? pI : iI,
        PI = eI.width,
        DI = eI.height,
        LI = [dJ.replacementClass, mI ? "".concat(dJ.cssPrefix, "-").concat(mI) : ""].filter((function(II) {
          return -1 === uI.classes.indexOf(II)
        })).filter((function(II) {
          return "" !== II || !!II
        })).concat(uI.classes).join(" "),
        XI = {
          children: [],
          attributes: wI(wI({}, uI.attributes), {}, {
            "data-prefix": rI,
            "data-icon": mI,
            class: LI,
            role: uI.attributes.role || "img",
            viewBox: "0 0 ".concat(PI, " ").concat(DI)
          })
        };
      (function(II) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(JI) {
          return JI in II
        }))
      })(uI.attributes) || uI.attributes["aria-hidden"] || (XI.attributes["aria-hidden"] = "true"), kI && (XI.attributes[LJ] = "");
      var HI = wI(wI({}, XI), {}, {
          prefix: rI,
          iconName: mI,
          main: iI,
          mask: pI,
          maskId: MI,
          transform: EI,
          symbol: gI,
          styles: wI({}, uI.styles)
        }),
        qI = pI.found && iI.found ? Qi("generateAbstractMask", HI) || {
          children: [],
          attributes: {}
        } : Qi("generateAbstractIcon", HI) || {
          children: [],
          attributes: {}
        },
        hI = qI.children,
        ZI = qI.attributes;
      return HI.children = hI, HI.attributes = ZI, gI ? function(II) {
        var JI = II.prefix,
          iI = II.iconName,
          pI = II.children,
          rI = II.attributes,
          mI = II.symbol,
          EI = !0 === mI ? "".concat(JI, "-").concat(dJ.cssPrefix, "-").concat(iI) : mI;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: wI(wI({}, rI), {}, {
              id: EI
            }),
            children: pI
          }]
        }]
      }(HI) : function(II) {
        var JI = II.children,
          iI = II.main,
          pI = II.mask,
          rI = II.attributes,
          mI = II.styles,
          EI = II.transform;
        if (zJ(EI) && iI.found && !pI.found) {
          var gI = {
            x: iI.width / iI.height / 2,
            y: .5
          };
          rI.style = vJ(wI(wI({}, mI), {}, {
            "transform-origin": "".concat(gI.x + EI.x / 16, "em ").concat(gI.y + EI.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: rI,
          children: JI
        }]
      }(HI)
    }

    function ip(II) {
      var JI = II.content,
        iI = II.width,
        pI = II.height,
        rI = II.transform,
        mI = II.extra,
        EI = II.watchable,
        gI = void 0 !== EI && EI,
        MI = wI(wI({}, mI.attributes), {}, {
          class: mI.classes.join(" ")
        });
      gI && (MI[LJ] = "");
      var uI = wI({}, mI.styles);
      zJ(rI) && (uI.transform = function(II) {
        var JI = II.transform,
          iI = II.width,
          pI = void 0 === iI ? 16 : iI,
          rI = II.height,
          mI = void 0 === rI ? 16 : rI,
          EI = II.startCentered,
          gI = void 0 !== EI && EI,
          wI = "";
        return wI += gI && NI ? "translate(".concat(JI.x / OJ - pI / 2, "em, ").concat(JI.y / OJ - mI / 2, "em) ") : gI ? "translate(calc(-50% + ".concat(JI.x / OJ, "em), calc(-50% + ").concat(JI.y / OJ, "em)) ") : "translate(".concat(JI.x / OJ, "em, ").concat(JI.y / OJ, "em) "), wI += "scale(".concat(JI.size / OJ * (JI.flipX ? -1 : 1), ", ").concat(JI.size / OJ * (JI.flipY ? -1 : 1), ") "), wI + "rotate(".concat(JI.rotate, "deg) ")
      }({
        transform: rI,
        startCentered: !0,
        width: iI,
        height: pI
      }), uI["-webkit-transform"] = uI.transform);
      var xI = vJ(uI);
      xI.length > 0 && (MI.style = xI);
      var kI = [];
      return kI.push({
        tag: "span",
        attributes: MI,
        children: [JI]
      }), kI
    }
    var pp = mi.styles;

    function rp(II) {
      var JI = II[0],
        iI = II[1],
        pI = MI(II.slice(4), 1)[0];
      return {
        found: !0,
        width: JI,
        height: iI,
        icon: Array.isArray(pI) ? {
          tag: "g",
          attributes: {
            class: "".concat(dJ.cssPrefix, "-").concat(fJ.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(dJ.cssPrefix, "-").concat(fJ.SECONDARY),
              fill: "currentColor",
              d: pI[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(dJ.cssPrefix, "-").concat(fJ.PRIMARY),
              fill: "currentColor",
              d: pI[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: pI
          }
        }
      }
    }
    var mp = {
      found: !1,
      width: 512,
      height: 512
    };

    function Ep(II, JI) {
      var iI = JI;
      return "fa" === JI && null !== dJ.styleDefault && (JI = Wi()), new Promise((function(pI, rI) {
        if ("fa" === iI) {
          var mI = bi(II) || {};
          II = mI.iconName || II, JI = mI.prefix || JI
        }
        if (II && JI && pp[JI] && pp[JI][II]) return pI(rp(pp[JI][II]));
        ! function(II, JI) {
          yJ || dJ.showMissingIcons || !II || console.error('Icon with name "'.concat(II, '" and prefix "').concat(JI, '" is missing.'))
        }(II, JI), pI(wI(wI({}, mp), {}, {
          icon: dJ.showMissingIcons && II && Qi("missingIconAbstract") || {}
        }))
      }))
    }
    var gp = function() {},
      wp = dJ.measurePerformance && CI && CI.mark && CI.measure ? CI : {
        mark: gp,
        measure: gp
      },
      Mp = 'FA "7.2.0"',
      xp = function(II) {
        wp.mark("".concat(Mp, " ").concat(II, " ends")), wp.measure("".concat(Mp, " ").concat(II), "".concat(Mp, " ").concat(II, " begins"), "".concat(Mp, " ").concat(II, " ends"))
      },
      kp = function(II) {
        return wp.mark("".concat(Mp, " ").concat(II, " begins")),
          function() {
            return xp(II)
          }
      },
      ep = function() {};

    function Pp(II) {
      return "string" === typeof(II.getAttribute ? II.getAttribute(LJ) : null)
    }

    function Dp(II) {
      return cI.createElementNS("http://www.w3.org/2000/svg", II)
    }

    function Lp(II) {
      return cI.createElement(II)
    }

    function Xp(II) {
      var JI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        iI = void 0 === JI ? "svg" === II.tag ? Dp : Lp : JI;
      if ("string" === typeof II) return cI.createTextNode(II);
      var pI = iI(II.tag);
      return Object.keys(II.attributes || []).forEach((function(JI) {
        pI.setAttribute(JI, II.attributes[JI])
      })), (II.children || []).forEach((function(II) {
        pI.appendChild(Xp(II, {
          ceFn: iI
        }))
      })), pI
    }
    var Hp = {
      replace: function(II) {
        var JI = II[0];
        if (JI.parentNode)
          if (II[1].forEach((function(II) {
              JI.parentNode.insertBefore(Xp(II), JI)
            })), null === JI.getAttribute(LJ) && dJ.keepOriginalSource) {
            var iI = cI.createComment(function(II) {
              var JI = " ".concat(II.outerHTML, " ");
              return "".concat(JI, "Font Awesome fontawesome.com ")
            }(JI));
            JI.parentNode.replaceChild(iI, JI)
          } else JI.remove()
      },
      nest: function(II) {
        var JI = II[0],
          iI = II[1];
        if (~UJ(JI).indexOf(dJ.replacementClass)) return Hp.replace(II);
        var pI = new RegExp("".concat(dJ.cssPrefix, "-.*"));
        if (delete iI[0].attributes.id, iI[0].attributes.class) {
          var rI = iI[0].attributes.class.split(" ").reduce((function(II, JI) {
            return JI === dJ.replacementClass || JI.match(pI) ? II.toSvg.push(JI) : II.toNode.push(JI), II
          }), {
            toNode: [],
            toSvg: []
          });
          iI[0].attributes.class = rI.toSvg.join(" "), 0 === rI.toNode.length ? JI.removeAttribute("class") : JI.setAttribute("class", rI.toNode.join(" "))
        }
        var mI = iI.map((function(II) {
          return Mi(II)
        })).join("\n");
        JI.setAttribute(LJ, ""), JI.innerHTML = mI
      }
    };

    function qp(II) {
      II()
    }

    function hp(II, JI) {
      var iI = "function" === typeof JI ? JI : ep;
      if (0 === II.length) iI();
      else {
        var pI = qp;
        "async" === dJ.mutateApproach && (pI = yI.requestAnimationFrame || qp), pI((function() {
          var JI = !0 === dJ.autoReplaceSvg ? Hp.replace : Hp[dJ.autoReplaceSvg] || Hp.replace,
            pI = kp("mutate");
          II.map(JI), pI(), iI()
        }))
      }
    }
    var Zp = !1;

    function Kp() {
      Zp = !0
    }

    function yp() {
      Zp = !1
    }
    var cp = null;

    function np(II) {
      if (nI && dJ.observeMutations) {
        var JI = II.treeCallback,
          iI = void 0 === JI ? ep : JI,
          pI = II.nodeCallback,
          rI = void 0 === pI ? ep : pI,
          mI = II.pseudoElementsCallback,
          EI = void 0 === mI ? ep : mI,
          gI = II.observeMutationsRoot,
          wI = void 0 === gI ? cI : gI;
        cp = new nI((function(II) {
          if (!Zp) {
            var JI = Wi();
            QJ(II).forEach((function(II) {
              if ("childList" === II.type && II.addedNodes.length > 0 && !Pp(II.addedNodes[0]) && (dJ.searchPseudoElements && EI(II.target), iI(II.target)), "attributes" === II.type && II.target.parentNode && dJ.searchPseudoElements && EI([II.target], !0), "attributes" === II.type && Pp(II.target) && ~oJ.indexOf(II.attributeName))
                if ("class" === II.attributeName && function(II) {
                    var JI = II.getAttribute ? II.getAttribute(HJ) : null,
                      iI = II.getAttribute ? II.getAttribute(qJ) : null;
                    return JI && iI
                  }(II.target)) {
                  var pI = fi(UJ(II.target)),
                    mI = pI.prefix,
                    gI = pI.iconName;
                  II.target.setAttribute(HJ, mI || JI), gI && II.target.setAttribute(qJ, gI)
                } else(wI = II.target) && wI.classList && wI.classList.contains && wI.classList.contains(dJ.replacementClass) && rI(II.target);
              var wI
            }))
          }
        })), FI && cp.observe(wI, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Cp(II) {
      var JI, iI, pI = II.getAttribute("data-prefix"),
        rI = II.getAttribute("data-icon"),
        mI = void 0 !== II.innerText ? II.innerText.trim() : "",
        EI = fi(UJ(II));
      return EI.prefix || (EI.prefix = Wi()), pI && rI && (EI.prefix = pI, EI.iconName = rI), EI.iconName && EI.prefix || (EI.prefix && mI.length > 0 && (EI.iconName = (JI = EI.prefix, iI = II.innerText, (Ki[JI] || {})[iI] || Ai(EI.prefix, ki(II.innerText)))), !EI.iconName && dJ.autoFetchSvg && II.firstChild && II.firstChild.nodeType === Node.TEXT_NODE && (EI.iconName = II.firstChild.data)), EI
    }

    function Fp(II) {
      var JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        iI = Cp(II),
        pI = iI.iconName,
        rI = iI.prefix,
        mI = iI.rest,
        EI = function(II) {
          return QJ(II.attributes).reduce((function(II, JI) {
            return "class" !== II.name && "style" !== II.name && (II[JI.name] = JI.value), II
          }), {})
        }(II),
        gI = Yi("parseNodeAttributes", {}, II),
        MI = JI.styleParser ? function(II) {
          var JI = II.getAttribute("style"),
            iI = [];
          return JI && (iI = JI.split(";").reduce((function(II, JI) {
            var iI = JI.split(":"),
              pI = iI[0],
              rI = iI.slice(1);
            return pI && rI.length > 0 && (II[pI] = rI.join(":").trim()), II
          }), {})), iI
        }(II) : [];
      return wI({
        iconName: pI,
        prefix: rI,
        transform: YJ,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: mI,
          styles: MI,
          attributes: EI
        }
      }, gI)
    }
    var Np = mi.styles;

    function Ap(II) {
      var JI = "nest" === dJ.autoReplaceSvg ? Fp(II, {
        styleParser: !1
      }) : Fp(II);
      return ~JI.extra.classes.indexOf(GJ) ? Qi("generateLayersText", II, JI) : Qi("generateSvgReplacementMutation", II, JI)
    }

    function Vp(II) {
      var JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!FI) return Promise.resolve();
      var iI = cI.documentElement.classList,
        pI = function(II) {
          return iI.add("".concat(hJ, "-").concat(II))
        },
        rI = function(II) {
          return iI.remove("".concat(hJ, "-").concat(II))
        },
        mI = dJ.autoFetchSvg ? [].concat(uI(IJ), uI(uJ)) : VI.concat(Object.keys(Np));
      mI.includes("fa") || mI.push("fa");
      var EI = [".".concat(GJ, ":not([").concat(LJ, "])")].concat(mI.map((function(II) {
        return ".".concat(II, ":not([").concat(LJ, "])")
      }))).join(", ");
      if (0 === EI.length) return Promise.resolve();
      var gI = [];
      try {
        gI = QJ(II.querySelectorAll(EI))
      } catch (xI) {}
      if (!(gI.length > 0)) return Promise.resolve();
      pI("pending"), rI("complete");
      var wI = kp("onTree"),
        MI = gI.reduce((function(II, JI) {
          try {
            var iI = Ap(JI);
            iI && II.push(iI)
          } catch (xI) {
            yJ || "MissingIcon" === xI.name && console.error(xI)
          }
          return II
        }), []);
      return new Promise((function(II, iI) {
        Promise.all(MI).then((function(iI) {
          hp(iI, (function() {
            pI("active"), pI("complete"), rI("pending"), "function" === typeof JI && JI(), wI(), II()
          }))
        })).catch((function(II) {
          wI(), iI(II)
        }))
      }))
    }

    function bp(II) {
      var JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Ap(II).then((function(II) {
        II && hp([II], JI)
      }))
    }
    var Wp = function(II) {
        var JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iI = JI.transform,
          pI = void 0 === iI ? YJ : iI,
          rI = JI.symbol,
          mI = void 0 !== rI && rI,
          EI = JI.mask,
          gI = void 0 === EI ? null : EI,
          MI = JI.maskId,
          uI = void 0 === MI ? null : MI,
          xI = JI.classes,
          kI = void 0 === xI ? [] : xI,
          eI = JI.attributes,
          PI = void 0 === eI ? {} : eI,
          DI = JI.styles,
          LI = void 0 === DI ? {} : DI;
        if (II) {
          var XI = II.prefix,
            HI = II.iconName,
            qI = II.icon;
          return Ip(wI({
            type: "icon"
          }, II), (function() {
            return Ri("beforeDOMElementCreation", {
              iconDefinition: II,
              params: JI
            }), Jp({
              icons: {
                main: rp(qI),
                mask: gI ? rp(gI.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: XI,
              iconName: HI,
              transform: wI(wI({}, YJ), pI),
              symbol: mI,
              maskId: uI,
              extra: {
                attributes: PI,
                styles: LI,
                classes: kI
              }
            })
          }))
        }
      },
      Gp = {
        mixout: function() {
          return {
            icon: (II = Wp, function(JI) {
              var iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                pI = (JI || {}).icon ? JI : Ui(JI || {}),
                rI = iI.mask;
              return rI && (rI = (rI || {}).icon ? rI : Ui(rI || {})), II(pI, wI(wI({}, iI), {}, {
                mask: rI
              }))
            })
          };
          var II
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(II) {
              return II.treeCallback = Vp, II.nodeCallback = bp, II
            }
          }
        },
        provides: function(II) {
          II.i2svg = function(II) {
            var JI = II.node,
              iI = void 0 === JI ? cI : JI,
              pI = II.callback;
            return Vp(iI, void 0 === pI ? function() {} : pI)
          }, II.generateSvgReplacementMutation = function(II, JI) {
            var iI = JI.iconName,
              pI = JI.prefix,
              rI = JI.transform,
              mI = JI.symbol,
              EI = JI.mask,
              gI = JI.maskId,
              wI = JI.extra;
            return new Promise((function(JI, uI) {
              Promise.all([Ep(iI, pI), EI.iconName ? Ep(EI.iconName, EI.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(EI) {
                var uI = MI(EI, 2),
                  xI = uI[0],
                  kI = uI[1];
                JI([II, Jp({
                  icons: {
                    main: xI,
                    mask: kI
                  },
                  prefix: pI,
                  iconName: iI,
                  transform: rI,
                  symbol: mI,
                  maskId: gI,
                  extra: wI,
                  watchable: !0
                })])
              })).catch(uI)
            }))
          }, II.generateAbstractIcon = function(II) {
            var JI, iI = II.children,
              pI = II.attributes,
              rI = II.main,
              mI = II.transform,
              EI = vJ(II.styles);
            return EI.length > 0 && (pI.style = EI), zJ(mI) && (JI = Qi("generateAbstractTransformGrouping", {
              main: rI,
              transform: mI,
              containerWidth: rI.width,
              iconWidth: rI.width
            })), iI.push(JI || rI.icon), {
              children: iI,
              attributes: pI
            }
          }
        }
      },
      jp = {
        mixout: function() {
          return {
            layer: function(II) {
              var JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                iI = JI.classes,
                pI = void 0 === iI ? [] : iI;
              return Ip({
                type: "layer"
              }, (function() {
                Ri("beforeDOMElementCreation", {
                  assembler: II,
                  params: JI
                });
                var iI = [];
                return II((function(II) {
                  Array.isArray(II) ? II.map((function(II) {
                    iI = iI.concat(II.abstract)
                  })) : iI = iI.concat(II.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(dJ.cssPrefix, "-layers")].concat(uI(pI)).join(" ")
                  },
                  children: iI
                }]
              }))
            }
          }
        }
      },
      op = {
        mixout: function() {
          return {
            counter: function(II) {
              var JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                iI = JI.title,
                pI = void 0 === iI ? null : iI,
                rI = JI.classes,
                mI = void 0 === rI ? [] : rI,
                EI = JI.attributes,
                gI = void 0 === EI ? {} : EI,
                MI = JI.styles,
                xI = void 0 === MI ? {} : MI;
              return Ip({
                type: "counter",
                content: II
              }, (function() {
                return Ri("beforeDOMElementCreation", {
                    content: II,
                    params: JI
                  }),
                  function(II) {
                    var JI = II.content,
                      iI = II.extra,
                      pI = wI(wI({}, iI.attributes), {}, {
                        class: iI.classes.join(" ")
                      }),
                      rI = vJ(iI.styles);
                    rI.length > 0 && (pI.style = rI);
                    var mI = [];
                    return mI.push({
                      tag: "span",
                      attributes: pI,
                      children: [JI]
                    }), mI
                  }({
                    content: II.toString(),
                    title: pI,
                    extra: {
                      attributes: gI,
                      styles: xI,
                      classes: ["".concat(dJ.cssPrefix, "-layers-counter")].concat(uI(mI))
                    }
                  })
              }))
            }
          }
        }
      },
      fp = {
        mixout: function() {
          return {
            text: function(II) {
              var JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                iI = JI.transform,
                pI = void 0 === iI ? YJ : iI,
                rI = JI.classes,
                mI = void 0 === rI ? [] : rI,
                EI = JI.attributes,
                gI = void 0 === EI ? {} : EI,
                MI = JI.styles,
                xI = void 0 === MI ? {} : MI;
              return Ip({
                type: "text",
                content: II
              }, (function() {
                return Ri("beforeDOMElementCreation", {
                  content: II,
                  params: JI
                }), ip({
                  content: II,
                  transform: wI(wI({}, YJ), pI),
                  extra: {
                    attributes: gI,
                    styles: xI,
                    classes: ["".concat(dJ.cssPrefix, "-layers-text")].concat(uI(mI))
                  }
                })
              }))
            }
          }
        },
        provides: function(II) {
          II.generateLayersText = function(II, JI) {
            var iI = JI.transform,
              pI = JI.extra,
              rI = null,
              mI = null;
            if (NI) {
              var EI = parseInt(getComputedStyle(II).fontSize, 10),
                gI = II.getBoundingClientRect();
              rI = gI.width / EI, mI = gI.height / EI
            }
            return Promise.resolve([II, ip({
              content: II.innerHTML,
              width: rI,
              height: mI,
              transform: iI,
              extra: pI,
              watchable: !0
            })])
          }
        }
      },
      sp = new RegExp('"', "ug"),
      tp = [1105920, 1112319],
      Sp = wI(wI(wI(wI({}, {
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
      Tp = Object.keys(Sp).reduce((function(II, JI) {
        return II[JI.toLowerCase()] = Sp[JI], II
      }), {}),
      dp = Object.keys(Tp).reduce((function(II, JI) {
        var iI = Tp[JI];
        return II[JI] = iI[900] || uI(Object.entries(iI))[0][1], II
      }), {});

    function ap(II, JI) {
      var iI = "".concat("data-fa-pseudo-element-pending").concat(JI.replace(":", "-"));
      return new Promise((function(pI, rI) {
        if (null !== II.getAttribute(iI)) return pI();
        var mI = QJ(II.children).filter((function(II) {
            return II.getAttribute(XJ) === JI
          }))[0],
          EI = yI.getComputedStyle(II, JI),
          gI = EI.getPropertyValue("font-family"),
          MI = gI.match(jJ),
          xI = EI.getPropertyValue("font-weight"),
          kI = EI.getPropertyValue("content");
        if (mI && !MI) return II.removeChild(mI), pI();
        if (MI && "none" !== kI && "" !== kI) {
          var eI = EI.getPropertyValue("content"),
            PI = function(II, JI) {
              var iI = II.replace(/^['"]|['"]$/g, "").toLowerCase(),
                pI = parseInt(JI),
                rI = isNaN(pI) ? "normal" : pI;
              return (Tp[iI] || {})[rI] || dp[iI]
            }(gI, xI),
            DI = function(II) {
              return ki(uI(II.replace(sp, ""))[0] || "")
            }(eI),
            LI = MI[0].startsWith("FontAwesome"),
            XI = function(II) {
              var JI = II.getPropertyValue("font-feature-settings").includes("ss01"),
                iI = II.getPropertyValue("content").replace(sp, ""),
                pI = iI.codePointAt(0),
                rI = pI >= tp[0] && pI <= tp[1],
                mI = 2 === iI.length && iI[0] === iI[1];
              return rI || mI || JI
            }(EI),
            HI = Ai(PI, DI),
            qI = HI;
          if (LI) {
            var hI = function(II) {
              var JI = ci[II],
                iI = Ai("fas", II);
              return JI || (iI ? {
                prefix: "fas",
                iconName: iI
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(DI);
            hI.iconName && hI.prefix && (HI = hI.iconName, PI = hI.prefix)
          }
          if (!HI || XI || mI && mI.getAttribute(HJ) === PI && mI.getAttribute(qJ) === qI) pI();
          else {
            II.setAttribute(iI, qI), mI && II.removeChild(mI);
            var ZI = {
                iconName: null,
                prefix: null,
                transform: YJ,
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
              KI = ZI.extra;
            KI.attributes[XJ] = JI, Ep(HI, PI).then((function(rI) {
              var mI = Jp(wI(wI({}, ZI), {}, {
                  icons: {
                    main: rI,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: PI,
                  iconName: qI,
                  extra: KI,
                  watchable: !0
                })),
                EI = cI.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === JI ? II.insertBefore(EI, II.firstChild) : II.appendChild(EI), EI.outerHTML = mI.map((function(II) {
                return Mi(II)
              })).join("\n"), II.removeAttribute(iI), pI()
            })).catch(rI)
          }
        } else pI()
      }))
    }

    function Op(II) {
      return Promise.all([ap(II, "::before"), ap(II, "::after")])
    }

    function Yp(II) {
      return II.parentNode !== document.head && !~ZJ.indexOf(II.tagName.toUpperCase()) && !II.getAttribute(XJ) && (!II.parentNode || "svg" !== II.parentNode.tagName)
    }
    var Rp = function(II) {
        return !!II && KJ.some((function(JI) {
          return II.includes(JI)
        }))
      },
      Qp = function(II) {
        if (!II) return [];
        var JI = new Set,
          iI = II.split(/,(?![^()]*\))/).map((function(II) {
            return II.trim()
          }));
        iI = iI.flatMap((function(II) {
          return II.includes("(") ? II : II.split(",").map((function(II) {
            return II.trim()
          }))
        }));
        var pI, rI = mI(iI);
        try {
          for (rI.s(); !(pI = rI.n()).done;) {
            var EI = pI.value;
            if (Rp(EI)) {
              var gI = KJ.reduce((function(II, JI) {
                return II.replace(JI, "")
              }), EI);
              "" !== gI && "*" !== gI && JI.add(gI)
            }
          }
        } catch (wI) {
          rI.e(wI)
        } finally {
          rI.f()
        }
        return JI
      };

    function Up(II) {
      if (FI) {
        var JI;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) JI = II;
        else if (dJ.searchPseudoElementsFullScan) JI = II.querySelectorAll("*");
        else {
          var iI, pI = new Set,
            rI = mI(document.styleSheets);
          try {
            for (rI.s(); !(iI = rI.n()).done;) {
              var EI = iI.value;
              try {
                var gI, wI = mI(EI.cssRules);
                try {
                  for (wI.s(); !(gI = wI.n()).done;) {
                    var MI, uI = gI.value,
                      xI = mI(Qp(uI.selectorText));
                    try {
                      for (xI.s(); !(MI = xI.n()).done;) {
                        var kI = MI.value;
                        pI.add(kI)
                      }
                    } catch (PI) {
                      xI.e(PI)
                    } finally {
                      xI.f()
                    }
                  }
                } catch (PI) {
                  wI.e(PI)
                } finally {
                  wI.f()
                }
              } catch (DI) {
                dJ.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(EI.href, " (").concat(DI.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (PI) {
            rI.e(PI)
          } finally {
            rI.f()
          }
          if (!pI.size) return;
          var eI = Array.from(pI).join(", ");
          try {
            JI = II.querySelectorAll(eI)
          } catch (LI) {}
        }
        return new Promise((function(II, iI) {
          var pI = QJ(JI).filter(Yp).map(Op),
            rI = kp("searchPseudoElements");
          Kp(), Promise.all(pI).then((function() {
            rI(), yp(), II()
          })).catch((function() {
            rI(), yp(), iI()
          }))
        }))
      }
    }
    var lp = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(II) {
              return II.pseudoElementsCallback = Up, II
            }
          }
        },
        provides: function(II) {
          II.pseudoElements2svg = function(II) {
            var JI = II.node,
              iI = void 0 === JI ? cI : JI;
            dJ.searchPseudoElements && Up(iI)
          }
        }
      },
      vp = !1,
      zp = function(II) {
        return II.toLowerCase().split(" ").reduce((function(II, JI) {
          var iI = JI.toLowerCase().split("-"),
            pI = iI[0],
            rI = iI.slice(1).join("-");
          if (pI && "h" === rI) return II.flipX = !0, II;
          if (pI && "v" === rI) return II.flipY = !0, II;
          if (rI = parseFloat(rI), isNaN(rI)) return II;
          switch (pI) {
            case "grow":
              II.size = II.size + rI;
              break;
            case "shrink":
              II.size = II.size - rI;
              break;
            case "left":
              II.x = II.x - rI;
              break;
            case "right":
              II.x = II.x + rI;
              break;
            case "up":
              II.y = II.y - rI;
              break;
            case "down":
              II.y = II.y + rI;
              break;
            case "rotate":
              II.rotate = II.rotate + rI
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
      Bp = {
        mixout: function() {
          return {
            parse: {
              transform: function(II) {
                return zp(II)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(II, JI) {
              var iI = JI.getAttribute("data-fa-transform");
              return iI && (II.transform = zp(iI)), II
            }
          }
        },
        provides: function(II) {
          II.generateAbstractTransformGrouping = function(II) {
            var JI = II.main,
              iI = II.transform,
              pI = II.containerWidth,
              rI = II.iconWidth,
              mI = {
                transform: "translate(".concat(pI / 2, " 256)")
              },
              EI = "translate(".concat(32 * iI.x, ", ").concat(32 * iI.y, ") "),
              gI = "scale(".concat(iI.size / 16 * (iI.flipX ? -1 : 1), ", ").concat(iI.size / 16 * (iI.flipY ? -1 : 1), ") "),
              MI = "rotate(".concat(iI.rotate, " 0 0)"),
              uI = {
                outer: mI,
                inner: {
                  transform: "".concat(EI, " ").concat(gI, " ").concat(MI)
                },
                path: {
                  transform: "translate(".concat(rI / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: wI({}, uI.outer),
              children: [{
                tag: "g",
                attributes: wI({}, uI.inner),
                children: [{
                  tag: JI.icon.tag,
                  children: JI.icon.children,
                  attributes: wI(wI({}, JI.icon.attributes), uI.path)
                }]
              }]
            }
          }
        }
      },
      Ir = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Jr(II) {
      var JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return II.attributes && (II.attributes.fill || JI) && (II.attributes.fill = "black"), II
    }
    var ir = {
        hooks: function() {
          return {
            parseNodeAttributes: function(II, JI) {
              var iI = JI.getAttribute("data-fa-mask"),
                pI = iI ? fi(iI.split(" ").map((function(II) {
                  return II.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return pI.prefix || (pI.prefix = Wi()), II.mask = pI, II.maskId = JI.getAttribute("data-fa-mask-id"), II
            }
          }
        },
        provides: function(II) {
          II.generateAbstractMask = function(II) {
            var JI, iI = II.children,
              pI = II.attributes,
              rI = II.main,
              mI = II.mask,
              EI = II.maskId,
              gI = II.transform,
              MI = rI.width,
              uI = rI.icon,
              xI = mI.width,
              kI = mI.icon,
              eI = function(II) {
                var JI = II.transform,
                  iI = II.containerWidth,
                  pI = II.iconWidth,
                  rI = {
                    transform: "translate(".concat(iI / 2, " 256)")
                  },
                  mI = "translate(".concat(32 * JI.x, ", ").concat(32 * JI.y, ") "),
                  EI = "scale(".concat(JI.size / 16 * (JI.flipX ? -1 : 1), ", ").concat(JI.size / 16 * (JI.flipY ? -1 : 1), ") "),
                  gI = "rotate(".concat(JI.rotate, " 0 0)");
                return {
                  outer: rI,
                  inner: {
                    transform: "".concat(mI, " ").concat(EI, " ").concat(gI)
                  },
                  path: {
                    transform: "translate(".concat(pI / 2 * -1, " -256)")
                  }
                }
              }({
                transform: gI,
                containerWidth: xI,
                iconWidth: MI
              }),
              PI = {
                tag: "rect",
                attributes: wI(wI({}, Ir), {}, {
                  fill: "white"
                })
              },
              DI = uI.children ? {
                children: uI.children.map(Jr)
              } : {},
              LI = {
                tag: "g",
                attributes: wI({}, eI.inner),
                children: [Jr(wI({
                  tag: uI.tag,
                  attributes: wI(wI({}, uI.attributes), eI.path)
                }, DI))]
              },
              XI = {
                tag: "g",
                attributes: wI({}, eI.outer),
                children: [LI]
              },
              HI = "mask-".concat(EI || RJ()),
              qI = "clip-".concat(EI || RJ()),
              hI = {
                tag: "mask",
                attributes: wI(wI({}, Ir), {}, {
                  id: HI,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [PI, XI]
              },
              ZI = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: qI
                  },
                  children: (JI = kI, "g" === JI.tag ? JI.children : [JI])
                }, hI]
              };
            return iI.push(ZI, {
              tag: "rect",
              attributes: wI({
                fill: "currentColor",
                "clip-path": "url(#".concat(qI, ")"),
                mask: "url(#".concat(HI, ")")
              }, Ir)
            }), {
              children: iI,
              attributes: pI
            }
          }
        }
      },
      pr = {
        provides: function(II) {
          var JI = !1;
          yI.matchMedia && (JI = yI.matchMedia("(prefers-reduced-motion: reduce)").matches), II.missingIconAbstract = function() {
            var II = [],
              iI = {
                fill: "currentColor"
              },
              pI = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            II.push({
              tag: "path",
              attributes: wI(wI({}, iI), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var rI = wI(wI({}, pI), {}, {
                attributeName: "opacity"
              }),
              mI = {
                tag: "circle",
                attributes: wI(wI({}, iI), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return JI || mI.children.push({
              tag: "animate",
              attributes: wI(wI({}, pI), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: wI(wI({}, rI), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), II.push(mI), II.push({
              tag: "path",
              attributes: wI(wI({}, iI), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: JI ? [] : [{
                tag: "animate",
                attributes: wI(wI({}, rI), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), JI || II.push({
              tag: "path",
              attributes: wI(wI({}, iI), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: wI(wI({}, rI), {}, {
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
    ! function(II, JI) {
      var iI = JI.mixoutsTo;
      Ti = II, di = {}, Object.keys(ai).forEach((function(II) {
        -1 === Oi.indexOf(II) && delete ai[II]
      })), Ti.forEach((function(II) {
        var JI = II.mixout ? II.mixout() : {};
        if (Object.keys(JI).forEach((function(II) {
            "function" === typeof JI[II] && (iI[II] = JI[II]), "object" === kI(JI[II]) && Object.keys(JI[II]).forEach((function(pI) {
              iI[II] || (iI[II] = {}), iI[II][pI] = JI[II][pI]
            }))
          })), II.hooks) {
          var pI = II.hooks();
          Object.keys(pI).forEach((function(II) {
            di[II] || (di[II] = []), di[II].push(pI[II])
          }))
        }
        II.provides && II.provides(ai)
      }))
    }([ii, Gp, jp, op, fp, lp, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Kp(), vp = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            np(Yi("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            cp && cp.disconnect()
          },
          watch: function(II) {
            var JI = II.observeMutationsRoot;
            vp ? yp() : np(Yi("mutationObserverCallbacks", {
              observeMutationsRoot: JI
            }))
          }
        }
      }
    }, Bp, ir, pr, {
      hooks: function() {
        return {
          parseNodeAttributes: function(II, JI) {
            var iI = JI.getAttribute("data-fa-symbol"),
              pI = null !== iI && ("" === iI || iI);
            return II.symbol = pI, II
          }
        }
      }
    }], {
      mixoutsTo: zi
    });
    var rr = zi.noAuto,
      mr = zi.config,
      Er = zi.library,
      gr = zi.dom,
      wr = zi.parse,
      Mr = zi.findIconDefinition,
      ur = zi.toHtml,
      xr = zi.icon,
      kr = zi.layer,
      er = zi.text,
      Pr = zi.counter
  },
  10078: II => {
    II.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);