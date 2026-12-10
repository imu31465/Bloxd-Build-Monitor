/*! For license information please see b4ruis.fa-renderer.88b2a9ed.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  8925: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      FontAwesomeIcon: () => Kf
    });
    var bf = If(8923),
      ef = If(7143),
      Lf = If.n(ef),
      nf = If(77);

    function Ef(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function af(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != typeof ff || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != typeof bf) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == typeof tf ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function df(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function sf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? df(Object(If), !0).forEach((function(tf) {
          af(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : df(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Df(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || Xf(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zf(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return Ef(ff)
      }(ff) || function(ff) {
        if ("undefined" != typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || Xf(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uf(ff) {
      return uf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, uf(ff)
    }

    function Xf(ff, tf) {
      if (ff) {
        if ("string" == typeof ff) return Ef(ff, tf);
        var If = {}.toString.call(ff).slice(8, -1);
        return "Object" === If && ff.constructor && (If = ff.constructor.name), "Map" === If || "Set" === If ? Array.from(ff) : "Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If) ? Ef(ff, tf) : void 0
      }
    }
    var of;
    try {
      var Cf = If(8932);
      of = Cf.version
    } catch (Bf) {
      of = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function wf(ff) {
      var tf = ff.beat,
        If = ff.fade,
        bf = ff.beatFade,
        ef = ff.bounce,
        Lf = ff.shake,
        nf = ff.flash,
        Ef = ff.spin,
        df = ff.spinPulse,
        sf = ff.spinReverse,
        zf = ff.pulse,
        uf = ff.fixedWidth,
        Xf = ff.inverse,
        Cf = ff.border,
        wf = ff.listItem,
        Uf = ff.flip,
        Jf = ff.size,
        rf = ff.rotation,
        Tf = ff.pull,
        Of = ff.swapOpacity,
        kf = ff.rotateBy,
        Kf = ff.widthAuto,
        lf = function(ff, tf) {
          for (var If = Df(ff.split("-"), 2), bf = If[0], ef = If[1], Lf = Df(tf.split("-"), 2), nf = Lf[0], Ef = Lf[1], af = bf.split("."), df = nf.split("."), sf = 0; sf < Math.max(af.length, df.length); sf++) {
            var zf = af[sf] || "0",
              uf = df[sf] || "0",
              Xf = parseInt(zf, 10),
              of = parseInt(uf, 10);
            if (Xf !== of) return Xf > of
          }
          for (var Cf = 0; Cf < Math.max(af.length, df.length); Cf++) {
            var wf = af[Cf] || "0",
              Uf = df[Cf] || "0";
            if (wf !== Uf && wf.length !== Uf.length) return wf.length < Uf.length
          }
          return !(ef && !Ef)
        }(of, "7.0.0"),
        Bf = af(af(af(af(af(af({
          "fa-beat": tf,
          "fa-fade": If,
          "fa-beat-fade": bf,
          "fa-bounce": ef,
          "fa-shake": Lf,
          "fa-flash": nf,
          "fa-spin": Ef,
          "fa-spin-reverse": sf,
          "fa-spin-pulse": df,
          "fa-pulse": zf,
          "fa-fw": uf,
          "fa-inverse": Xf,
          "fa-border": Cf,
          "fa-li": wf,
          "fa-flip": !0 === Uf,
          "fa-flip-horizontal": "horizontal" === Uf || "both" === Uf,
          "fa-flip-vertical": "vertical" === Uf || "both" === Uf
        }, "fa-".concat(Jf), "undefined" !== typeof Jf && null !== Jf), "fa-rotate-".concat(rf), "undefined" !== typeof rf && null !== rf && 0 !== rf), "fa-pull-".concat(Tf), "undefined" !== typeof Tf && null !== Tf), "fa-swap-opacity", Of), "fa-rotate-by", lf && kf), "fa-width-auto", lf && Kf);
      return Object.keys(Bf).map((function(ff) {
        return Bf[ff] ? ff : null
      })).filter((function(ff) {
        return ff
      }))
    }

    function Uf(ff) {
      return tf = ff, (tf -= 0) === tf ? ff : (ff = ff.replace(/[\-_\s]+(.)?/g, (function(ff, tf) {
        return tf ? tf.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ff.substr(1);
      var tf
    }
    var Jf = ["style"];
    var rf = !1;
    try {
      rf = !0
    } catch (Bf) {}

    function Tf(ff) {
      return ff && "object" === uf(ff) && ff.prefix && ff.iconName && ff.icon ? ff : bf.parse.icon ? bf.parse.icon(ff) : null === ff ? null : ff && "object" === uf(ff) && ff.prefix && ff.iconName ? ff : Array.isArray(ff) && 2 === ff.length ? {
        prefix: ff[0],
        iconName: ff[1]
      } : "string" === typeof ff ? {
        prefix: "fas",
        iconName: ff
      } : void 0
    }

    function Of(ff, tf) {
      return Array.isArray(tf) && tf.length > 0 || !Array.isArray(tf) && tf ? af({}, ff, tf) : {}
    }
    var kf = {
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
      Kf = nf.forwardRef((function(ff, tf) {
        var If = sf(sf({}, kf), ff),
          ef = If.icon,
          Lf = If.mask,
          nf = If.symbol,
          Ef = If.className,
          af = If.title,
          df = If.titleId,
          Df = If.maskId,
          uf = Tf(ef),
          Xf = Of("classes", [].concat(zf(wf(If)), zf((Ef || "").split(" ")))),
          of = Of("transform", "string" === typeof If.transform ? bf.parse.transform(If.transform) : If.transform),
          Cf = Of("mask", Tf(Lf)),
          Uf = (0, bf.icon)(uf, sf(sf(sf(sf({}, Xf), of), Cf), {}, {
            symbol: nf,
            title: af,
            titleId: df,
            maskId: Df
          }));
        if (!Uf) return function() {
          var ff;
          !rf && console && "function" === typeof console.error && (ff = console).error.apply(ff, arguments)
        }("Could not find icon", uf), null;
        var Jf = Uf.abstract,
          Kf = {
            ref: tf
          };
        return Object.keys(If).forEach((function(ff) {
          kf.hasOwnProperty(ff) || (Kf[ff] = If[ff])
        })), lf(Jf[0], Kf)
      }));
    Kf.displayName = "FontAwesomeIcon", Kf.propTypes = {
      beat: Lf().bool,
      border: Lf().bool,
      beatFade: Lf().bool,
      bounce: Lf().bool,
      className: Lf().string,
      fade: Lf().bool,
      flash: Lf().bool,
      mask: Lf().oneOfType([Lf().object, Lf().array, Lf().string]),
      maskId: Lf().string,
      fixedWidth: Lf().bool,
      inverse: Lf().bool,
      flip: Lf().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Lf().oneOfType([Lf().object, Lf().array, Lf().string]),
      listItem: Lf().bool,
      pull: Lf().oneOf(["right", "left"]),
      pulse: Lf().bool,
      rotation: Lf().oneOf([0, 90, 180, 270]),
      rotateBy: Lf().bool,
      shake: Lf().bool,
      size: Lf().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Lf().bool,
      spinPulse: Lf().bool,
      spinReverse: Lf().bool,
      symbol: Lf().oneOfType([Lf().bool, Lf().string]),
      title: Lf().string,
      titleId: Lf().string,
      transform: Lf().oneOfType([Lf().string, Lf().object]),
      swapOpacity: Lf().bool,
      widthAuto: Lf().bool
    };
    var lf = function ff(tf, If) {
      var bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof If) return If;
      var ef = (If.children || []).map((function(If) {
          return ff(tf, If)
        })),
        Lf = Object.keys(If.attributes || {}).reduce((function(ff, tf) {
          var bf = If.attributes[tf];
          switch (tf) {
            case "class":
              ff.attrs.className = bf, delete If.attributes.class;
              break;
            case "style":
              ff.attrs.style = bf.split(";").map((function(ff) {
                return ff.trim()
              })).filter((function(ff) {
                return ff
              })).reduce((function(ff, tf) {
                var If, bf = tf.indexOf(":"),
                  ef = Uf(tf.slice(0, bf)),
                  Lf = tf.slice(bf + 1).trim();
                return ef.startsWith("webkit") ? ff[(If = ef, If.charAt(0).toUpperCase() + If.slice(1))] = Lf : ff[ef] = Lf, ff
              }), {});
              break;
            default:
              0 === tf.indexOf("aria-") || 0 === tf.indexOf("data-") ? ff.attrs[tf.toLowerCase()] = bf : ff.attrs[Uf(tf)] = bf
          }
          return ff
        }), {
          attrs: {}
        }),
        nf = bf.style,
        Ef = void 0 === nf ? {} : nf,
        af = function(ff, tf) {
          if (null == ff) return {};
          var If, bf, ef = function(ff, tf) {
            if (null == ff) return {};
            var If = {};
            for (var bf in ff)
              if ({}.hasOwnProperty.call(ff, bf)) {
                if (-1 !== tf.indexOf(bf)) continue;
                If[bf] = ff[bf]
              } return If
          }(ff, tf);
          if (Object.getOwnPropertySymbols) {
            var Lf = Object.getOwnPropertySymbols(ff);
            for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], -1 === tf.indexOf(If) && {}.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
          }
          return ef
        }(bf, Jf);
      return Lf.attrs.style = sf(sf({}, Lf.attrs.style), Ef), tf.apply(void 0, [If.tag, sf(sf({}, Lf.attrs), af)].concat(zf(ef)))
    }.bind(null, nf.createElement)
  },
  7148: (ff, tf, If) => {
    var bf = If(7154);

    function ef() {}

    function Lf() {}
    Lf.resetWarningCache = ef, ff.exports = function() {
      function ff(ff, tf, If, ef, Lf, nf) {
        if (nf !== bf) {
          var Ef = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ef.name = "Invariant Violation", Ef
        }
      }

      function tf() {
        return ff
      }
      ff.isRequired = ff;
      var If = {
        array: ff,
        bigint: ff,
        bool: ff,
        func: ff,
        number: ff,
        object: ff,
        string: ff,
        symbol: ff,
        any: ff,
        arrayOf: tf,
        element: ff,
        elementType: ff,
        instanceOf: tf,
        node: ff,
        objectOf: tf,
        oneOf: tf,
        oneOfType: tf,
        shape: tf,
        exact: tf,
        checkPropTypes: Lf,
        resetWarningCache: ef
      };
      return If.PropTypes = If, If
    }
  },
  7143: (ff, tf, If) => {
    ff.exports = If(7148)()
  },
  7154: ff => {
    ff.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8923: (ff, tf, If) => {
    function bf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function ef(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Df(bf.key), bf)
      }
    }

    function Lf(ff, tf) {
      var If = "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
      if (!If) {
        if (Array.isArray(ff) || (If = uf(ff)) || tf && ff && "number" == typeof ff.length) {
          If && (ff = If);
          var bf = 0,
            ef = function() {};
          return {
            s: ef,
            n: function() {
              return bf >= ff.length ? {
                done: !0
              } : {
                done: !1,
                value: ff[bf++]
              }
            },
            e: function(ff) {
              throw ff
            },
            f: ef
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Lf, nf = !0,
        Ef = !1;
      return {
        s: function() {
          If = If.call(ff)
        },
        n: function() {
          var ff = If.next();
          return nf = ff.done, ff
        },
        e: function(ff) {
          Ef = !0, Lf = ff
        },
        f: function() {
          try {
            nf || null == If.return || If.return()
          } finally {
            if (Ef) throw Lf
          }
        }
      }
    }

    function nf(ff, tf, If) {
      return (tf = Df(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Ef(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function af(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Ef(Object(If), !0).forEach((function(tf) {
          nf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Ef(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function df(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || uf(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sf(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return bf(ff)
      }(ff) || function(ff) {
        if ("undefined" != typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || uf(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Df(ff) {
      var tf = function(ff, tf) {
        if ("object" != typeof ff || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != typeof bf) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == typeof tf ? tf : tf + ""
    }

    function zf(ff) {
      return zf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, zf(ff)
    }

    function uf(ff, tf) {
      if (ff) {
        if ("string" == typeof ff) return bf(ff, tf);
        var If = {}.toString.call(ff).slice(8, -1);
        return "Object" === If && ff.constructor && (If = ff.constructor.name), "Map" === If || "Set" === If ? Array.from(ff) : "Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If) ? bf(ff, tf) : void 0
      }
    }
    If.r(tf), If.d(tf, {
      api: () => HI,
      config: () => Le,
      counter: () => ue,
      dom: () => Ee,
      findIconDefinition: () => de,
      icon: () => se,
      layer: () => De,
      library: () => ne,
      noAuto: () => ee,
      parse: () => ae,
      text: () => ze,
      toHtml: () => ce
    });
    var Xf = function() {},
      of = {},
      Cf = {},
      wf = null,
      Uf = {
        mark: Xf,
        measure: Xf
      };
    try {
      "undefined" !== typeof window && (of = window), "undefined" !== typeof document && (Cf = document), "undefined" !== typeof MutationObserver && (wf = MutationObserver), "undefined" !== typeof performance && (Uf = performance)
    } catch (xf) {}
    var Jf, rf, Tf = (of.navigator || {}).userAgent,
      Of = void 0 === Tf ? "" : Tf,
      kf = of,
      Kf = Cf,
      lf = wf,
      Bf = Uf,
      Qf = (kf.document, !!Kf.documentElement && !!Kf.head && "function" === typeof Kf.addEventListener && "function" === typeof Kf.createElement),
      Yf = ~Of.indexOf("MSIE") || ~Of.indexOf("Trident/"),
      Af = {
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
      Sf = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Vf = "classic",
      jf = "duotone",
      Rf = "sharp",
      Pf = "sharp-duotone",
      yf = "chisel",
      mf = "etch",
      hf = "graphite",
      vf = "jelly",
      Nf = "jelly-duo",
      Gf = "jelly-fill",
      Zf = "notdog",
      xf = "notdog-duo",
      Mf = "slab",
      Wf = "slab-press",
      qf = "thumbprint",
      gf = "utility",
      pf = "utility-duo",
      Ff = "utility-fill",
      Hf = "whiteboard",
      ft = [Vf, jf, Rf, Pf, yf, mf, hf, vf, Nf, Gf, Zf, xf, Mf, Wf, qf, gf, pf, Ff, Hf],
      tt = (nf(nf(nf(nf(nf(nf(nf(nf(nf(nf(Jf = {}, Vf, "Classic"), jf, "Duotone"), Rf, "Sharp"), Pf, "Sharp Duotone"), yf, "Chisel"), mf, "Etch"), hf, "Graphite"), vf, "Jelly"), Nf, "Jelly Duo"), Gf, "Jelly Fill"), nf(nf(nf(nf(nf(nf(nf(nf(nf(Jf, Zf, "Notdog"), xf, "Notdog Duo"), Mf, "Slab"), Wf, "Slab Press"), qf, "Thumbprint"), gf, "Utility"), pf, "Utility Duo"), Ff, "Utility Fill"), Hf, "Whiteboard"), new Map([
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
      It = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      bt = {
        fak: "kit",
        "fa-kit": "kit"
      },
      et = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Lt = (nf(nf({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      nt = {
        "kit-duotone": "fakd"
      },
      Et = "duotone-group",
      dt = "swap-opacity",
      ct = "primary",
      st = "secondary",
      Dt = (nf(nf(nf(nf(nf(nf(nf(nf(nf(nf(rf = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), nf(nf(nf(nf(nf(nf(nf(nf(nf(rf, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), nf(nf({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      zt = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      ut = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      Xt = ut.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      ot = [].concat(sf(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Et, dt, ct, st]).concat(ut.map((function(ff) {
        return "".concat(ff, "x")
      }))).concat(Xt.map((function(ff) {
        return "w-".concat(ff)
      }))),
      Ct = "___FONT_AWESOME___",
      wt = "svg-inline--fa",
      Ut = "data-fa-i2svg",
      Jt = "data-fa-pseudo-element",
      rt = "data-prefix",
      Tt = "data-icon",
      Ot = "fontawesome-i2svg",
      kt = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Kt = ["::before", "::after", ":before", ":after"],
      lt = function() {
        try {
          return !0
        } catch (ff) {
          return !1
        }
      }();

    function Bt(ff) {
      return new Proxy(ff, {
        get: function(ff, tf) {
          return tf in ff ? ff[tf] : ff[Vf]
        }
      })
    }
    var Qt = af({}, Af);
    Qt[Vf] = af(af(af(af({}, {
      "fa-duotone": "duotone"
    }), Af[Vf]), bt), et);
    var Yt = Bt(Qt),
      At = af({}, {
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
    At[Vf] = af(af(af(af({}, {
      duotone: "fad"
    }), At[Vf]), Lt), nt);
    var St = Bt(At),
      Vt = af({}, Dt);
    Vt[Vf] = af(af({}, Vt[Vf]), {
      fak: "fa-kit"
    });
    var jt = Bt(Vt),
      Rt = af({}, {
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
    Rt[Vf] = af(af({}, Rt[Vf]), {
      "fa-kit": "fak"
    });
    Bt(Rt);
    var Pt = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      yt = "fa-layers-text",
      mt = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      ht = (Bt(af({}, {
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
      vt = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      Nt = [].concat(sf(["kit"]), sf(ot)),
      Gt = kf.FontAwesomeConfig || {};
    if (Kf && "function" === typeof Kf.querySelector) {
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
      ].forEach((function(ff) {
        var tf = df(ff, 2),
          If = tf[0],
          bf = tf[1],
          ef = function(ff) {
            return "" === ff || "false" !== ff && ("true" === ff || ff)
          }(function(ff) {
            var tf = Kf.querySelector("script[" + ff + "]");
            if (tf) return tf.getAttribute(ff)
          }(If));
        void 0 !== ef && null !== ef && (Gt[bf] = ef)
      }))
    }
    var Zt = {
      styleDefault: "solid",
      familyDefault: Vf,
      cssPrefix: "fa",
      replacementClass: wt,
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
    Gt.familyPrefix && (Gt.cssPrefix = Gt.familyPrefix);
    var xt = af(af({}, Zt), Gt);
    xt.autoReplaceSvg || (xt.observeMutations = !1);
    var it = {};
    Object.keys(Zt).forEach((function(ff) {
      Object.defineProperty(it, ff, {
        enumerable: !0,
        set: function(tf) {
          xt[ff] = tf, Mt.forEach((function(ff) {
            return ff(it)
          }))
        },
        get: function() {
          return xt[ff]
        }
      })
    })), Object.defineProperty(it, "familyPrefix", {
      enumerable: !0,
      set: function(ff) {
        xt.cssPrefix = ff, Mt.forEach((function(ff) {
          return ff(it)
        }))
      },
      get: function() {
        return xt.cssPrefix
      }
    }), kf.FontAwesomeConfig = it;
    var Mt = [];
    var Wt = 16,
      qt = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function gt() {
      for (var ff = 12, tf = ""; ff-- > 0;) tf += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return tf
    }

    function pt(ff) {
      for (var tf = [], If = (ff || []).length >>> 0; If--;) tf[If] = ff[If];
      return tf
    }

    function Ft(ff) {
      return ff.classList ? pt(ff.classList) : (ff.getAttribute("class") || "").split(" ").filter((function(ff) {
        return ff
      }))
    }

    function Ht(ff) {
      return "".concat(ff).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function fI(ff) {
      return Object.keys(ff || {}).reduce((function(tf, If) {
        return tf + "".concat(If, ": ").concat(ff[If].trim(), ";")
      }), "")
    }

    function tI(ff) {
      return ff.size !== qt.size || ff.x !== qt.x || ff.y !== qt.y || ff.rotate !== qt.rotate || ff.flipX || ff.flipY
    }

    function II() {
      var ff = "fa",
        tf = wt,
        If = it.cssPrefix,
        bf = it.replacementClass,
        ef = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (If !== ff || bf !== tf) {
        var Lf = new RegExp("\\.".concat(ff, "\\-"), "g"),
          nf = new RegExp("\\--".concat(ff, "\\-"), "g"),
          Ef = new RegExp("\\.".concat(tf), "g");
        ef = ef.replace(Lf, ".".concat(If, "-")).replace(nf, "--".concat(If, "-")).replace(Ef, ".".concat(bf))
      }
      return ef
    }
    var bI = !1;

    function eI() {
      it.autoAddCss && !bI && (! function(ff) {
        if (ff && Qf) {
          var tf = Kf.createElement("style");
          tf.setAttribute("type", "text/css"), tf.innerHTML = ff;
          for (var If = Kf.head.childNodes, bf = null, ef = If.length - 1; ef > -1; ef--) {
            var Lf = If[ef],
              nf = (Lf.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(nf) > -1 && (bf = Lf)
          }
          Kf.head.insertBefore(tf, bf)
        }
      }(II()), bI = !0)
    }
    var LI = {
        mixout: function() {
          return {
            dom: {
              css: II,
              insertCss: eI
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              eI()
            },
            beforeI2svg: function() {
              eI()
            }
          }
        }
      },
      nI = kf || {};
    nI[Ct] || (nI[Ct] = {}), nI[Ct].styles || (nI[Ct].styles = {}), nI[Ct].hooks || (nI[Ct].hooks = {}), nI[Ct].shims || (nI[Ct].shims = []);
    var EI = nI[Ct],
      aI = [],
      dI = function() {
        Kf.removeEventListener("DOMContentLoaded", dI), cI = 1, aI.map((function(ff) {
          return ff()
        }))
      },
      cI = !1;

    function sI(ff) {
      var tf = ff.tag,
        If = ff.attributes,
        bf = void 0 === If ? {} : If,
        ef = ff.children,
        Lf = void 0 === ef ? [] : ef;
      return "string" === typeof ff ? Ht(ff) : "<".concat(tf, " ").concat(function(ff) {
        return Object.keys(ff || {}).reduce((function(tf, If) {
          return tf + "".concat(If, '="').concat(Ht(ff[If]), '" ')
        }), "").trim()
      }(bf), ">").concat(Lf.map(sI).join(""), "</").concat(tf, ">")
    }

    function DI(ff, tf, If) {
      if (ff && ff[tf] && ff[tf][If]) return {
        prefix: tf,
        iconName: If,
        icon: ff[tf][If]
      }
    }
    Qf && ((cI = (Kf.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Kf.readyState)) || Kf.addEventListener("DOMContentLoaded", dI));
    var zI = function(ff, tf, If, bf) {
      var ef, Lf, nf, Ef = Object.keys(ff),
        af = Ef.length,
        df = void 0 !== bf ? function(ff, tf) {
          return function(If, bf, ef, Lf) {
            return ff.call(tf, If, bf, ef, Lf)
          }
        }(tf, bf) : tf;
      for (void 0 === If ? (ef = 1, nf = ff[Ef[0]]) : (ef = 0, nf = If); ef < af; ef++) nf = df(nf, ff[Lf = Ef[ef]], Lf, ff);
      return nf
    };

    function uI(ff) {
      return 1 !== sf(ff).length ? null : ff.codePointAt(0).toString(16)
    }

    function XI(ff) {
      return Object.keys(ff).reduce((function(tf, If) {
        var bf = ff[If];
        return !!bf.icon ? tf[bf.iconName] = bf.icon : tf[If] = bf, tf
      }), {})
    }

    function oI(ff, tf) {
      var If = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        bf = void 0 !== If && If,
        ef = XI(tf);
      "function" !== typeof EI.hooks.addPack || bf ? EI.styles[ff] = af(af({}, EI.styles[ff] || {}), ef) : EI.hooks.addPack(ff, XI(tf)), "fas" === ff && oI("fa", tf)
    }
    var CI = EI.styles,
      wI = EI.shims,
      UI = Object.keys(jt),
      JI = UI.reduce((function(ff, tf) {
        return ff[tf] = Object.keys(jt[tf]), ff
      }), {}),
      rI = null,
      TI = {},
      OI = {},
      kI = {},
      KI = {},
      lI = {};

    function BI(ff, tf) {
      var If, bf = tf.split("-"),
        ef = bf[0],
        Lf = bf.slice(1).join("-");
      return ef !== ff || "" === Lf || (If = Lf, ~Nt.indexOf(If)) ? null : Lf
    }
    var QI, YI = function() {
      var ff = function(ff) {
        return zI(CI, (function(tf, If, bf) {
          return tf[bf] = zI(If, ff, {}), tf
        }), {})
      };
      TI = ff((function(ff, tf, If) {
        (tf[3] && (ff[tf[3]] = If), tf[2]) && tf[2].filter((function(ff) {
          return "number" === typeof ff
        })).forEach((function(tf) {
          ff[tf.toString(16)] = If
        }));
        return ff
      })), OI = ff((function(ff, tf, If) {
        (ff[If] = If, tf[2]) && tf[2].filter((function(ff) {
          return "string" === typeof ff
        })).forEach((function(tf) {
          ff[tf] = If
        }));
        return ff
      })), lI = ff((function(ff, tf, If) {
        var bf = tf[2];
        return ff[If] = If, bf.forEach((function(tf) {
          ff[tf] = If
        })), ff
      }));
      var tf = "far" in CI || it.autoFetchSvg,
        If = zI(wI, (function(ff, If) {
          var bf = If[0],
            ef = If[1],
            Lf = If[2];
          return "far" !== ef || tf || (ef = "fas"), "string" === typeof bf && (ff.names[bf] = {
            prefix: ef,
            iconName: Lf
          }), "number" === typeof bf && (ff.unicodes[bf.toString(16)] = {
            prefix: ef,
            iconName: Lf
          }), ff
        }), {
          names: {},
          unicodes: {}
        });
      kI = If.names, KI = If.unicodes, rI = RI(it.styleDefault, {
        family: it.familyDefault
      })
    };

    function AI(ff, tf) {
      return (TI[ff] || {})[tf]
    }

    function SI(ff, tf) {
      return (lI[ff] || {})[tf]
    }

    function VI(ff) {
      return kI[ff] || {
        prefix: null,
        iconName: null
      }
    }

    function jI() {
      return rI
    }
    QI = function(ff) {
      rI = RI(ff.styleDefault, {
        family: it.familyDefault
      })
    }, Mt.push(QI), YI();

    function RI(ff) {
      var tf = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        If = void 0 === tf ? Vf : tf,
        bf = Yt[If][ff];
      if (If === jf && !ff) return "fad";
      var ef = St[If][ff] || St[If][bf],
        Lf = ff in EI.styles ? ff : null;
      return ef || Lf || null
    }

    function PI(ff) {
      return ff.sort().filter((function(ff, tf, If) {
        return If.indexOf(ff) === tf
      }))
    }
    var yI = zt.concat(It);

    function mI(ff) {
      var tf = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        If = void 0 !== tf && tf,
        bf = null,
        ef = PI(ff.filter((function(ff) {
          return yI.includes(ff)
        }))),
        Lf = PI(ff.filter((function(ff) {
          return !yI.includes(ff)
        }))),
        nf = df(ef.filter((function(ff) {
          return bf = ff, !Sf.includes(ff)
        })), 1)[0],
        Ef = void 0 === nf ? null : nf,
        sf = function(ff) {
          var tf = Vf,
            If = UI.reduce((function(ff, tf) {
              return ff[tf] = "".concat(it.cssPrefix, "-").concat(tf), ff
            }), {});
          return ft.forEach((function(bf) {
            (ff.includes(If[bf]) || ff.some((function(ff) {
              return JI[bf].includes(ff)
            }))) && (tf = bf)
          })), tf
        }(ef),
        Df = af(af({}, function(ff) {
          var tf = [],
            If = null;
          return ff.forEach((function(ff) {
            var bf = BI(it.cssPrefix, ff);
            bf ? If = bf : ff && tf.push(ff)
          })), {
            iconName: If,
            rest: tf
          }
        }(Lf)), {}, {
          prefix: RI(Ef, {
            family: sf
          })
        });
      return af(af(af({}, Df), function(ff) {
        var tf = ff.values,
          If = ff.family,
          bf = ff.canonical,
          ef = ff.givenPrefix,
          Lf = void 0 === ef ? "" : ef,
          nf = ff.styles,
          Ef = void 0 === nf ? {} : nf,
          af = ff.config,
          df = void 0 === af ? {} : af,
          sf = If === jf,
          Df = tf.includes("fa-duotone") || tf.includes("fad"),
          zf = "duotone" === df.familyDefault,
          uf = "fad" === bf.prefix || "fa-duotone" === bf.prefix;
        !sf && (Df || zf || uf) && (bf.prefix = "fad");
        (tf.includes("fa-brands") || tf.includes("fab")) && (bf.prefix = "fab");
        if (!bf.prefix && hI.includes(If)) {
          if (Object.keys(Ef).find((function(ff) {
              return vI.includes(ff)
            })) || df.autoFetchSvg) {
            var Xf = tt.get(If).defaultShortPrefixId;
            bf.prefix = Xf, bf.iconName = SI(bf.prefix, bf.iconName) || bf.iconName
          }
        }
        "fa" !== bf.prefix && "fa" !== Lf || (bf.prefix = jI() || "fas");
        return bf
      }({
        values: ff,
        family: sf,
        styles: CI,
        config: it,
        canonical: Df,
        givenPrefix: bf
      })), function(ff, tf, If) {
        var bf = If.prefix,
          ef = If.iconName;
        if (ff || !bf || !ef) return {
          prefix: bf,
          iconName: ef
        };
        var Lf = "fa" === tf ? VI(ef) : {},
          nf = SI(bf, ef);
        ef = Lf.iconName || nf || ef, "far" !== (bf = Lf.prefix || bf) || CI.far || !CI.fas || it.autoFetchSvg || (bf = "fas");
        return {
          prefix: bf,
          iconName: ef
        }
      }(If, bf, Df))
    }
    var hI = ft.filter((function(ff) {
        return ff !== Vf || ff !== jf
      })),
      vI = Object.keys(Dt).filter((function(ff) {
        return ff !== Vf
      })).map((function(ff) {
        return Object.keys(Dt[ff])
      })).flat();
    var NI = function() {
        return function(ff, tf, If) {
          return tf && ef(ff.prototype, tf), If && ef(ff, If), Object.defineProperty(ff, "prototype", {
            writable: !1
          }), ff
        }((function ff() {
          ! function(ff, tf) {
            if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
          }(this, ff), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ff = this, tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
            var ef = If.reduce(this._pullDefinitions, {});
            Object.keys(ef).forEach((function(tf) {
              ff.definitions[tf] = af(af({}, ff.definitions[tf] || {}), ef[tf]), oI(tf, ef[tf]);
              var If = jt[Vf][tf];
              If && oI(If, ef[tf]), YI()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ff, tf) {
            var If = tf.prefix && tf.iconName && tf.icon ? {
              0: tf
            } : tf;
            return Object.keys(If).map((function(tf) {
              var bf = If[tf],
                ef = bf.prefix,
                Lf = bf.iconName,
                nf = bf.icon,
                Ef = nf[2];
              ff[ef] || (ff[ef] = {}), Ef.length > 0 && Ef.forEach((function(tf) {
                "string" === typeof tf && (ff[ef][tf] = nf)
              })), ff[ef][Lf] = nf
            })), ff
          }
        }])
      }(),
      GI = [],
      ZI = {},
      xI = {},
      iI = Object.keys(xI);

    function MI(ff, tf) {
      for (var If = arguments.length, bf = new Array(If > 2 ? If - 2 : 0), ef = 2; ef < If; ef++) bf[ef - 2] = arguments[ef];
      return (ZI[ff] || []).forEach((function(ff) {
        tf = ff.apply(null, [tf].concat(bf))
      })), tf
    }

    function WI(ff) {
      for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
      (ZI[ff] || []).forEach((function(ff) {
        ff.apply(null, If)
      }))
    }

    function qI() {
      var ff = arguments[0],
        tf = Array.prototype.slice.call(arguments, 1);
      return xI[ff] ? xI[ff].apply(null, tf) : void 0
    }

    function gI(ff) {
      "fa" === ff.prefix && (ff.prefix = "fas");
      var tf = ff.iconName,
        If = ff.prefix || jI();
      if (tf) return tf = SI(If, tf) || tf, DI(pI.definitions, If, tf) || DI(EI.styles, If, tf)
    }
    var pI = new NI,
      FI = {
        i2svg: function() {
          var ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Qf ? (WI("beforeI2svg", ff), qI("pseudoElements2svg", ff), qI("i2svg", ff)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ff, tf = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            If = tf.autoReplaceSvgRoot;
          !1 === it.autoReplaceSvg && (it.autoReplaceSvg = !0), it.observeMutations = !0, ff = function() {
            fb({
              autoReplaceSvgRoot: If
            }), WI("watch", tf)
          }, Qf && (cI ? setTimeout(ff, 0) : aI.push(ff))
        }
      },
      HI = {
        noAuto: function() {
          it.autoReplaceSvg = !1, it.observeMutations = !1, WI("noAuto")
        },
        config: it,
        dom: FI,
        parse: {
          icon: function(ff) {
            if (null === ff) return null;
            if ("object" === zf(ff) && ff.prefix && ff.iconName) return {
              prefix: ff.prefix,
              iconName: SI(ff.prefix, ff.iconName) || ff.iconName
            };
            if (Array.isArray(ff) && 2 === ff.length) {
              var tf = 0 === ff[1].indexOf("fa-") ? ff[1].slice(3) : ff[1],
                If = RI(ff[0]);
              return {
                prefix: If,
                iconName: SI(If, tf) || tf
              }
            }
            if ("string" === typeof ff && (ff.indexOf("".concat(it.cssPrefix, "-")) > -1 || ff.match(Pt))) {
              var bf = mI(ff.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: bf.prefix || jI(),
                iconName: SI(bf.prefix, bf.iconName) || bf.iconName
              }
            }
            if ("string" === typeof ff) {
              var ef = jI();
              return {
                prefix: ef,
                iconName: SI(ef, ff) || ff
              }
            }
          }
        },
        library: pI,
        findIconDefinition: gI,
        toHtml: sI
      },
      fb = function() {
        var ff = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          tf = void 0 === ff ? Kf : ff;
        (Object.keys(EI.styles).length > 0 || it.autoFetchSvg) && Qf && it.autoReplaceSvg && HI.dom.i2svg({
          node: tf
        })
      };

    function tb(ff, tf) {
      return Object.defineProperty(ff, "abstract", {
        get: tf
      }), Object.defineProperty(ff, "html", {
        get: function() {
          return ff.abstract.map((function(ff) {
            return sI(ff)
          }))
        }
      }), Object.defineProperty(ff, "node", {
        get: function() {
          if (Qf) {
            var tf = Kf.createElement("div");
            return tf.innerHTML = ff.html, tf.children
          }
        }
      }), ff
    }

    function Ib(ff) {
      var tf = ff.icons,
        If = tf.main,
        bf = tf.mask,
        ef = ff.prefix,
        Lf = ff.iconName,
        nf = ff.transform,
        Ef = ff.symbol,
        df = ff.maskId,
        sf = ff.extra,
        Df = ff.watchable,
        zf = void 0 !== Df && Df,
        uf = bf.found ? bf : If,
        Xf = uf.width,
        of = uf.height,
        Cf = [it.replacementClass, Lf ? "".concat(it.cssPrefix, "-").concat(Lf) : ""].filter((function(ff) {
          return -1 === sf.classes.indexOf(ff)
        })).filter((function(ff) {
          return "" !== ff || !!ff
        })).concat(sf.classes).join(" "),
        wf = {
          children: [],
          attributes: af(af({}, sf.attributes), {}, {
            "data-prefix": ef,
            "data-icon": Lf,
            class: Cf,
            role: sf.attributes.role || "img",
            viewBox: "0 0 ".concat(Xf, " ").concat(of)
          })
        };
      (function(ff) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(tf) {
          return tf in ff
        }))
      })(sf.attributes) || sf.attributes["aria-hidden"] || (wf.attributes["aria-hidden"] = "true"), zf && (wf.attributes[Ut] = "");
      var Uf = af(af({}, wf), {}, {
          prefix: ef,
          iconName: Lf,
          main: If,
          mask: bf,
          maskId: df,
          transform: nf,
          symbol: Ef,
          styles: af({}, sf.styles)
        }),
        Jf = bf.found && If.found ? qI("generateAbstractMask", Uf) || {
          children: [],
          attributes: {}
        } : qI("generateAbstractIcon", Uf) || {
          children: [],
          attributes: {}
        },
        rf = Jf.children,
        Tf = Jf.attributes;
      return Uf.children = rf, Uf.attributes = Tf, Ef ? function(ff) {
        var tf = ff.prefix,
          If = ff.iconName,
          bf = ff.children,
          ef = ff.attributes,
          Lf = ff.symbol,
          nf = !0 === Lf ? "".concat(tf, "-").concat(it.cssPrefix, "-").concat(If) : Lf;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: af(af({}, ef), {}, {
              id: nf
            }),
            children: bf
          }]
        }]
      }(Uf) : function(ff) {
        var tf = ff.children,
          If = ff.main,
          bf = ff.mask,
          ef = ff.attributes,
          Lf = ff.styles,
          nf = ff.transform;
        if (tI(nf) && If.found && !bf.found) {
          var Ef = {
            x: If.width / If.height / 2,
            y: .5
          };
          ef.style = fI(af(af({}, Lf), {}, {
            "transform-origin": "".concat(Ef.x + nf.x / 16, "em ").concat(Ef.y + nf.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: ef,
          children: tf
        }]
      }(Uf)
    }

    function bb(ff) {
      var tf = ff.content,
        If = ff.width,
        bf = ff.height,
        ef = ff.transform,
        Lf = ff.extra,
        nf = ff.watchable,
        Ef = void 0 !== nf && nf,
        df = af(af({}, Lf.attributes), {}, {
          class: Lf.classes.join(" ")
        });
      Ef && (df[Ut] = "");
      var sf = af({}, Lf.styles);
      tI(ef) && (sf.transform = function(ff) {
        var tf = ff.transform,
          If = ff.width,
          bf = void 0 === If ? 16 : If,
          ef = ff.height,
          Lf = void 0 === ef ? 16 : ef,
          nf = ff.startCentered,
          Ef = void 0 !== nf && nf,
          af = "";
        return af += Ef && Yf ? "translate(".concat(tf.x / Wt - bf / 2, "em, ").concat(tf.y / Wt - Lf / 2, "em) ") : Ef ? "translate(calc(-50% + ".concat(tf.x / Wt, "em), calc(-50% + ").concat(tf.y / Wt, "em)) ") : "translate(".concat(tf.x / Wt, "em, ").concat(tf.y / Wt, "em) "), af += "scale(".concat(tf.size / Wt * (tf.flipX ? -1 : 1), ", ").concat(tf.size / Wt * (tf.flipY ? -1 : 1), ") "), af + "rotate(".concat(tf.rotate, "deg) ")
      }({
        transform: ef,
        startCentered: !0,
        width: If,
        height: bf
      }), sf["-webkit-transform"] = sf.transform);
      var Df = fI(sf);
      Df.length > 0 && (df.style = Df);
      var zf = [];
      return zf.push({
        tag: "span",
        attributes: df,
        children: [tf]
      }), zf
    }
    var eb = EI.styles;

    function Lb(ff) {
      var tf = ff[0],
        If = ff[1],
        bf = df(ff.slice(4), 1)[0];
      return {
        found: !0,
        width: tf,
        height: If,
        icon: Array.isArray(bf) ? {
          tag: "g",
          attributes: {
            class: "".concat(it.cssPrefix, "-").concat(vt.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(it.cssPrefix, "-").concat(vt.SECONDARY),
              fill: "currentColor",
              d: bf[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(it.cssPrefix, "-").concat(vt.PRIMARY),
              fill: "currentColor",
              d: bf[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: bf
          }
        }
      }
    }
    var nb = {
      found: !1,
      width: 512,
      height: 512
    };

    function Eb(ff, tf) {
      var If = tf;
      return "fa" === tf && null !== it.styleDefault && (tf = jI()), new Promise((function(bf, ef) {
        if ("fa" === If) {
          var Lf = VI(ff) || {};
          ff = Lf.iconName || ff, tf = Lf.prefix || tf
        }
        if (ff && tf && eb[tf] && eb[tf][ff]) return bf(Lb(eb[tf][ff]));
        ! function(ff, tf) {
          lt || it.showMissingIcons || !ff || console.error('Icon with name "'.concat(ff, '" and prefix "').concat(tf, '" is missing.'))
        }(ff, tf), bf(af(af({}, nb), {}, {
          icon: it.showMissingIcons && ff && qI("missingIconAbstract") || {}
        }))
      }))
    }
    var ab = function() {},
      db = it.measurePerformance && Bf && Bf.mark && Bf.measure ? Bf : {
        mark: ab,
        measure: ab
      },
      cb = 'FA "7.2.0"',
      sb = function(ff) {
        db.mark("".concat(cb, " ").concat(ff, " ends")), db.measure("".concat(cb, " ").concat(ff), "".concat(cb, " ").concat(ff, " begins"), "".concat(cb, " ").concat(ff, " ends"))
      },
      Db = function(ff) {
        return db.mark("".concat(cb, " ").concat(ff, " begins")),
          function() {
            return sb(ff)
          }
      },
      zb = function() {};

    function ub(ff) {
      return "string" === typeof(ff.getAttribute ? ff.getAttribute(Ut) : null)
    }

    function Xb(ff) {
      return Kf.createElementNS("http://www.w3.org/2000/svg", ff)
    }

    function ob(ff) {
      return Kf.createElement(ff)
    }

    function Cb(ff) {
      var tf = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        If = void 0 === tf ? "svg" === ff.tag ? Xb : ob : tf;
      if ("string" === typeof ff) return Kf.createTextNode(ff);
      var bf = If(ff.tag);
      return Object.keys(ff.attributes || []).forEach((function(tf) {
        bf.setAttribute(tf, ff.attributes[tf])
      })), (ff.children || []).forEach((function(ff) {
        bf.appendChild(Cb(ff, {
          ceFn: If
        }))
      })), bf
    }
    var wb = {
      replace: function(ff) {
        var tf = ff[0];
        if (tf.parentNode)
          if (ff[1].forEach((function(ff) {
              tf.parentNode.insertBefore(Cb(ff), tf)
            })), null === tf.getAttribute(Ut) && it.keepOriginalSource) {
            var If = Kf.createComment(function(ff) {
              var tf = " ".concat(ff.outerHTML, " ");
              return "".concat(tf, "Font Awesome fontawesome.com ")
            }(tf));
            tf.parentNode.replaceChild(If, tf)
          } else tf.remove()
      },
      nest: function(ff) {
        var tf = ff[0],
          If = ff[1];
        if (~Ft(tf).indexOf(it.replacementClass)) return wb.replace(ff);
        var bf = new RegExp("".concat(it.cssPrefix, "-.*"));
        if (delete If[0].attributes.id, If[0].attributes.class) {
          var ef = If[0].attributes.class.split(" ").reduce((function(ff, tf) {
            return tf === it.replacementClass || tf.match(bf) ? ff.toSvg.push(tf) : ff.toNode.push(tf), ff
          }), {
            toNode: [],
            toSvg: []
          });
          If[0].attributes.class = ef.toSvg.join(" "), 0 === ef.toNode.length ? tf.removeAttribute("class") : tf.setAttribute("class", ef.toNode.join(" "))
        }
        var Lf = If.map((function(ff) {
          return sI(ff)
        })).join("\n");
        tf.setAttribute(Ut, ""), tf.innerHTML = Lf
      }
    };

    function Ub(ff) {
      ff()
    }

    function Jb(ff, tf) {
      var If = "function" === typeof tf ? tf : zb;
      if (0 === ff.length) If();
      else {
        var bf = Ub;
        "async" === it.mutateApproach && (bf = kf.requestAnimationFrame || Ub), bf((function() {
          var tf = !0 === it.autoReplaceSvg ? wb.replace : wb[it.autoReplaceSvg] || wb.replace,
            bf = Db("mutate");
          ff.map(tf), bf(), If()
        }))
      }
    }
    var rb = !1;

    function Tb() {
      rb = !0
    }

    function Ob() {
      rb = !1
    }
    var kb = null;

    function Kb(ff) {
      if (lf && it.observeMutations) {
        var tf = ff.treeCallback,
          If = void 0 === tf ? zb : tf,
          bf = ff.nodeCallback,
          ef = void 0 === bf ? zb : bf,
          Lf = ff.pseudoElementsCallback,
          nf = void 0 === Lf ? zb : Lf,
          Ef = ff.observeMutationsRoot,
          af = void 0 === Ef ? Kf : Ef;
        kb = new lf((function(ff) {
          if (!rb) {
            var tf = jI();
            pt(ff).forEach((function(ff) {
              if ("childList" === ff.type && ff.addedNodes.length > 0 && !ub(ff.addedNodes[0]) && (it.searchPseudoElements && nf(ff.target), If(ff.target)), "attributes" === ff.type && ff.target.parentNode && it.searchPseudoElements && nf([ff.target], !0), "attributes" === ff.type && ub(ff.target) && ~ht.indexOf(ff.attributeName))
                if ("class" === ff.attributeName && function(ff) {
                    var tf = ff.getAttribute ? ff.getAttribute(rt) : null,
                      If = ff.getAttribute ? ff.getAttribute(Tt) : null;
                    return tf && If
                  }(ff.target)) {
                  var bf = mI(Ft(ff.target)),
                    Lf = bf.prefix,
                    Ef = bf.iconName;
                  ff.target.setAttribute(rt, Lf || tf), Ef && ff.target.setAttribute(Tt, Ef)
                } else(af = ff.target) && af.classList && af.classList.contains && af.classList.contains(it.replacementClass) && ef(ff.target);
              var af
            }))
          }
        })), Qf && kb.observe(af, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function lb(ff) {
      var tf, If, bf = ff.getAttribute("data-prefix"),
        ef = ff.getAttribute("data-icon"),
        Lf = void 0 !== ff.innerText ? ff.innerText.trim() : "",
        nf = mI(Ft(ff));
      return nf.prefix || (nf.prefix = jI()), bf && ef && (nf.prefix = bf, nf.iconName = ef), nf.iconName && nf.prefix || (nf.prefix && Lf.length > 0 && (nf.iconName = (tf = nf.prefix, If = ff.innerText, (OI[tf] || {})[If] || AI(nf.prefix, uI(ff.innerText)))), !nf.iconName && it.autoFetchSvg && ff.firstChild && ff.firstChild.nodeType === Node.TEXT_NODE && (nf.iconName = ff.firstChild.data)), nf
    }

    function Bb(ff) {
      var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        If = lb(ff),
        bf = If.iconName,
        ef = If.prefix,
        Lf = If.rest,
        nf = function(ff) {
          return pt(ff.attributes).reduce((function(ff, tf) {
            return "class" !== ff.name && "style" !== ff.name && (ff[tf.name] = tf.value), ff
          }), {})
        }(ff),
        Ef = MI("parseNodeAttributes", {}, ff),
        df = tf.styleParser ? function(ff) {
          var tf = ff.getAttribute("style"),
            If = [];
          return tf && (If = tf.split(";").reduce((function(ff, tf) {
            var If = tf.split(":"),
              bf = If[0],
              ef = If.slice(1);
            return bf && ef.length > 0 && (ff[bf] = ef.join(":").trim()), ff
          }), {})), If
        }(ff) : [];
      return af({
        iconName: bf,
        prefix: ef,
        transform: qt,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Lf,
          styles: df,
          attributes: nf
        }
      }, Ef)
    }
    var Qb = EI.styles;

    function Yb(ff) {
      var tf = "nest" === it.autoReplaceSvg ? Bb(ff, {
        styleParser: !1
      }) : Bb(ff);
      return ~tf.extra.classes.indexOf(yt) ? qI("generateLayersText", ff, tf) : qI("generateSvgReplacementMutation", ff, tf)
    }

    function Ab(ff) {
      var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Qf) return Promise.resolve();
      var If = Kf.documentElement.classList,
        bf = function(ff) {
          return If.add("".concat(Ot, "-").concat(ff))
        },
        ef = function(ff) {
          return If.remove("".concat(Ot, "-").concat(ff))
        },
        Lf = it.autoFetchSvg ? [].concat(sf(It), sf(zt)) : Sf.concat(Object.keys(Qb));
      Lf.includes("fa") || Lf.push("fa");
      var nf = [".".concat(yt, ":not([").concat(Ut, "])")].concat(Lf.map((function(ff) {
        return ".".concat(ff, ":not([").concat(Ut, "])")
      }))).join(", ");
      if (0 === nf.length) return Promise.resolve();
      var Ef = [];
      try {
        Ef = pt(ff.querySelectorAll(nf))
      } catch (Df) {}
      if (!(Ef.length > 0)) return Promise.resolve();
      bf("pending"), ef("complete");
      var af = Db("onTree"),
        df = Ef.reduce((function(ff, tf) {
          try {
            var If = Yb(tf);
            If && ff.push(If)
          } catch (Df) {
            lt || "MissingIcon" === Df.name && console.error(Df)
          }
          return ff
        }), []);
      return new Promise((function(ff, If) {
        Promise.all(df).then((function(If) {
          Jb(If, (function() {
            bf("active"), bf("complete"), ef("pending"), "function" === typeof tf && tf(), af(), ff()
          }))
        })).catch((function(ff) {
          af(), If(ff)
        }))
      }))
    }

    function Sb(ff) {
      var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Yb(ff).then((function(ff) {
        ff && Jb([ff], tf)
      }))
    }
    var Vb = function(ff) {
        var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          If = tf.transform,
          bf = void 0 === If ? qt : If,
          ef = tf.symbol,
          Lf = void 0 !== ef && ef,
          nf = tf.mask,
          Ef = void 0 === nf ? null : nf,
          df = tf.maskId,
          sf = void 0 === df ? null : df,
          Df = tf.classes,
          zf = void 0 === Df ? [] : Df,
          uf = tf.attributes,
          Xf = void 0 === uf ? {} : uf,
          of = tf.styles,
          Cf = void 0 === of ? {} : of;
        if (ff) {
          var wf = ff.prefix,
            Uf = ff.iconName,
            Jf = ff.icon;
          return tb(af({
            type: "icon"
          }, ff), (function() {
            return WI("beforeDOMElementCreation", {
              iconDefinition: ff,
              params: tf
            }), Ib({
              icons: {
                main: Lb(Jf),
                mask: Ef ? Lb(Ef.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: wf,
              iconName: Uf,
              transform: af(af({}, qt), bf),
              symbol: Lf,
              maskId: sf,
              extra: {
                attributes: Xf,
                styles: Cf,
                classes: zf
              }
            })
          }))
        }
      },
      jb = {
        mixout: function() {
          return {
            icon: (ff = Vb, function(tf) {
              var If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                bf = (tf || {}).icon ? tf : gI(tf || {}),
                ef = If.mask;
              return ef && (ef = (ef || {}).icon ? ef : gI(ef || {})), ff(bf, af(af({}, If), {}, {
                mask: ef
              }))
            })
          };
          var ff
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ff) {
              return ff.treeCallback = Ab, ff.nodeCallback = Sb, ff
            }
          }
        },
        provides: function(ff) {
          ff.i2svg = function(ff) {
            var tf = ff.node,
              If = void 0 === tf ? Kf : tf,
              bf = ff.callback;
            return Ab(If, void 0 === bf ? function() {} : bf)
          }, ff.generateSvgReplacementMutation = function(ff, tf) {
            var If = tf.iconName,
              bf = tf.prefix,
              ef = tf.transform,
              Lf = tf.symbol,
              nf = tf.mask,
              Ef = tf.maskId,
              af = tf.extra;
            return new Promise((function(tf, sf) {
              Promise.all([Eb(If, bf), nf.iconName ? Eb(nf.iconName, nf.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(nf) {
                var sf = df(nf, 2),
                  Df = sf[0],
                  zf = sf[1];
                tf([ff, Ib({
                  icons: {
                    main: Df,
                    mask: zf
                  },
                  prefix: bf,
                  iconName: If,
                  transform: ef,
                  symbol: Lf,
                  maskId: Ef,
                  extra: af,
                  watchable: !0
                })])
              })).catch(sf)
            }))
          }, ff.generateAbstractIcon = function(ff) {
            var tf, If = ff.children,
              bf = ff.attributes,
              ef = ff.main,
              Lf = ff.transform,
              nf = fI(ff.styles);
            return nf.length > 0 && (bf.style = nf), tI(Lf) && (tf = qI("generateAbstractTransformGrouping", {
              main: ef,
              transform: Lf,
              containerWidth: ef.width,
              iconWidth: ef.width
            })), If.push(tf || ef.icon), {
              children: If,
              attributes: bf
            }
          }
        }
      },
      Rb = {
        mixout: function() {
          return {
            layer: function(ff) {
              var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                If = tf.classes,
                bf = void 0 === If ? [] : If;
              return tb({
                type: "layer"
              }, (function() {
                WI("beforeDOMElementCreation", {
                  assembler: ff,
                  params: tf
                });
                var If = [];
                return ff((function(ff) {
                  Array.isArray(ff) ? ff.map((function(ff) {
                    If = If.concat(ff.abstract)
                  })) : If = If.concat(ff.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(it.cssPrefix, "-layers")].concat(sf(bf)).join(" ")
                  },
                  children: If
                }]
              }))
            }
          }
        }
      },
      Pb = {
        mixout: function() {
          return {
            counter: function(ff) {
              var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                If = tf.title,
                bf = void 0 === If ? null : If,
                ef = tf.classes,
                Lf = void 0 === ef ? [] : ef,
                nf = tf.attributes,
                Ef = void 0 === nf ? {} : nf,
                df = tf.styles,
                Df = void 0 === df ? {} : df;
              return tb({
                type: "counter",
                content: ff
              }, (function() {
                return WI("beforeDOMElementCreation", {
                    content: ff,
                    params: tf
                  }),
                  function(ff) {
                    var tf = ff.content,
                      If = ff.extra,
                      bf = af(af({}, If.attributes), {}, {
                        class: If.classes.join(" ")
                      }),
                      ef = fI(If.styles);
                    ef.length > 0 && (bf.style = ef);
                    var Lf = [];
                    return Lf.push({
                      tag: "span",
                      attributes: bf,
                      children: [tf]
                    }), Lf
                  }({
                    content: ff.toString(),
                    title: bf,
                    extra: {
                      attributes: Ef,
                      styles: Df,
                      classes: ["".concat(it.cssPrefix, "-layers-counter")].concat(sf(Lf))
                    }
                  })
              }))
            }
          }
        }
      },
      yb = {
        mixout: function() {
          return {
            text: function(ff) {
              var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                If = tf.transform,
                bf = void 0 === If ? qt : If,
                ef = tf.classes,
                Lf = void 0 === ef ? [] : ef,
                nf = tf.attributes,
                Ef = void 0 === nf ? {} : nf,
                df = tf.styles,
                Df = void 0 === df ? {} : df;
              return tb({
                type: "text",
                content: ff
              }, (function() {
                return WI("beforeDOMElementCreation", {
                  content: ff,
                  params: tf
                }), bb({
                  content: ff,
                  transform: af(af({}, qt), bf),
                  extra: {
                    attributes: Ef,
                    styles: Df,
                    classes: ["".concat(it.cssPrefix, "-layers-text")].concat(sf(Lf))
                  }
                })
              }))
            }
          }
        },
        provides: function(ff) {
          ff.generateLayersText = function(ff, tf) {
            var If = tf.transform,
              bf = tf.extra,
              ef = null,
              Lf = null;
            if (Yf) {
              var nf = parseInt(getComputedStyle(ff).fontSize, 10),
                Ef = ff.getBoundingClientRect();
              ef = Ef.width / nf, Lf = Ef.height / nf
            }
            return Promise.resolve([ff, bb({
              content: ff.innerHTML,
              width: ef,
              height: Lf,
              transform: If,
              extra: bf,
              watchable: !0
            })])
          }
        }
      },
      mb = new RegExp('"', "ug"),
      hb = [1105920, 1112319],
      vb = af(af(af(af({}, {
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
      Nb = Object.keys(vb).reduce((function(ff, tf) {
        return ff[tf.toLowerCase()] = vb[tf], ff
      }), {}),
      Gb = Object.keys(Nb).reduce((function(ff, tf) {
        var If = Nb[tf];
        return ff[tf] = If[900] || sf(Object.entries(If))[0][1], ff
      }), {});

    function Zb(ff, tf) {
      var If = "".concat("data-fa-pseudo-element-pending").concat(tf.replace(":", "-"));
      return new Promise((function(bf, ef) {
        if (null !== ff.getAttribute(If)) return bf();
        var Lf = pt(ff.children).filter((function(ff) {
            return ff.getAttribute(Jt) === tf
          }))[0],
          nf = kf.getComputedStyle(ff, tf),
          Ef = nf.getPropertyValue("font-family"),
          df = Ef.match(mt),
          Df = nf.getPropertyValue("font-weight"),
          zf = nf.getPropertyValue("content");
        if (Lf && !df) return ff.removeChild(Lf), bf();
        if (df && "none" !== zf && "" !== zf) {
          var uf = nf.getPropertyValue("content"),
            Xf = function(ff, tf) {
              var If = ff.replace(/^['"]|['"]$/g, "").toLowerCase(),
                bf = parseInt(tf),
                ef = isNaN(bf) ? "normal" : bf;
              return (Nb[If] || {})[ef] || Gb[If]
            }(Ef, Df),
            of = function(ff) {
              return uI(sf(ff.replace(mb, ""))[0] || "")
            }(uf),
            Cf = df[0].startsWith("FontAwesome"),
            wf = function(ff) {
              var tf = ff.getPropertyValue("font-feature-settings").includes("ss01"),
                If = ff.getPropertyValue("content").replace(mb, ""),
                bf = If.codePointAt(0),
                ef = bf >= hb[0] && bf <= hb[1],
                Lf = 2 === If.length && If[0] === If[1];
              return ef || Lf || tf
            }(nf),
            Uf = AI(Xf, of),
            Jf = Uf;
          if (Cf) {
            var rf = function(ff) {
              var tf = KI[ff],
                If = AI("fas", ff);
              return tf || (If ? {
                prefix: "fas",
                iconName: If
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(of);
            rf.iconName && rf.prefix && (Uf = rf.iconName, Xf = rf.prefix)
          }
          if (!Uf || wf || Lf && Lf.getAttribute(rt) === Xf && Lf.getAttribute(Tt) === Jf) bf();
          else {
            ff.setAttribute(If, Jf), Lf && ff.removeChild(Lf);
            var Tf = {
                iconName: null,
                prefix: null,
                transform: qt,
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
              Of = Tf.extra;
            Of.attributes[Jt] = tf, Eb(Uf, Xf).then((function(ef) {
              var Lf = Ib(af(af({}, Tf), {}, {
                  icons: {
                    main: ef,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Xf,
                  iconName: Jf,
                  extra: Of,
                  watchable: !0
                })),
                nf = Kf.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === tf ? ff.insertBefore(nf, ff.firstChild) : ff.appendChild(nf), nf.outerHTML = Lf.map((function(ff) {
                return sI(ff)
              })).join("\n"), ff.removeAttribute(If), bf()
            })).catch(ef)
          }
        } else bf()
      }))
    }

    function xb(ff) {
      return Promise.all([Zb(ff, "::before"), Zb(ff, "::after")])
    }

    function ib(ff) {
      return ff.parentNode !== document.head && !~kt.indexOf(ff.tagName.toUpperCase()) && !ff.getAttribute(Jt) && (!ff.parentNode || "svg" !== ff.parentNode.tagName)
    }
    var Mb = function(ff) {
        return !!ff && Kt.some((function(tf) {
          return ff.includes(tf)
        }))
      },
      Wb = function(ff) {
        if (!ff) return [];
        var tf = new Set,
          If = ff.split(/,(?![^()]*\))/).map((function(ff) {
            return ff.trim()
          }));
        If = If.flatMap((function(ff) {
          return ff.includes("(") ? ff : ff.split(",").map((function(ff) {
            return ff.trim()
          }))
        }));
        var bf, ef = Lf(If);
        try {
          for (ef.s(); !(bf = ef.n()).done;) {
            var nf = bf.value;
            if (Mb(nf)) {
              var Ef = Kt.reduce((function(ff, tf) {
                return ff.replace(tf, "")
              }), nf);
              "" !== Ef && "*" !== Ef && tf.add(Ef)
            }
          }
        } catch (af) {
          ef.e(af)
        } finally {
          ef.f()
        }
        return tf
      };

    function qb(ff) {
      if (Qf) {
        var tf;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) tf = ff;
        else if (it.searchPseudoElementsFullScan) tf = ff.querySelectorAll("*");
        else {
          var If, bf = new Set,
            ef = Lf(document.styleSheets);
          try {
            for (ef.s(); !(If = ef.n()).done;) {
              var nf = If.value;
              try {
                var Ef, af = Lf(nf.cssRules);
                try {
                  for (af.s(); !(Ef = af.n()).done;) {
                    var df, sf = Ef.value,
                      Df = Lf(Wb(sf.selectorText));
                    try {
                      for (Df.s(); !(df = Df.n()).done;) {
                        var zf = df.value;
                        bf.add(zf)
                      }
                    } catch (Xf) {
                      Df.e(Xf)
                    } finally {
                      Df.f()
                    }
                  }
                } catch (Xf) {
                  af.e(Xf)
                } finally {
                  af.f()
                }
              } catch (of) {
                it.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(nf.href, " (").concat(of.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Xf) {
            ef.e(Xf)
          } finally {
            ef.f()
          }
          if (!bf.size) return;
          var uf = Array.from(bf).join(", ");
          try {
            tf = ff.querySelectorAll(uf)
          } catch (Cf) {}
        }
        return new Promise((function(ff, If) {
          var bf = pt(tf).filter(ib).map(xb),
            ef = Db("searchPseudoElements");
          Tb(), Promise.all(bf).then((function() {
            ef(), Ob(), ff()
          })).catch((function() {
            ef(), Ob(), If()
          }))
        }))
      }
    }
    var gb = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ff) {
              return ff.pseudoElementsCallback = qb, ff
            }
          }
        },
        provides: function(ff) {
          ff.pseudoElements2svg = function(ff) {
            var tf = ff.node,
              If = void 0 === tf ? Kf : tf;
            it.searchPseudoElements && qb(If)
          }
        }
      },
      pb = !1,
      Fb = function(ff) {
        return ff.toLowerCase().split(" ").reduce((function(ff, tf) {
          var If = tf.toLowerCase().split("-"),
            bf = If[0],
            ef = If.slice(1).join("-");
          if (bf && "h" === ef) return ff.flipX = !0, ff;
          if (bf && "v" === ef) return ff.flipY = !0, ff;
          if (ef = parseFloat(ef), isNaN(ef)) return ff;
          switch (bf) {
            case "grow":
              ff.size = ff.size + ef;
              break;
            case "shrink":
              ff.size = ff.size - ef;
              break;
            case "left":
              ff.x = ff.x - ef;
              break;
            case "right":
              ff.x = ff.x + ef;
              break;
            case "up":
              ff.y = ff.y - ef;
              break;
            case "down":
              ff.y = ff.y + ef;
              break;
            case "rotate":
              ff.rotate = ff.rotate + ef
          }
          return ff
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Hb = {
        mixout: function() {
          return {
            parse: {
              transform: function(ff) {
                return Fb(ff)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ff, tf) {
              var If = tf.getAttribute("data-fa-transform");
              return If && (ff.transform = Fb(If)), ff
            }
          }
        },
        provides: function(ff) {
          ff.generateAbstractTransformGrouping = function(ff) {
            var tf = ff.main,
              If = ff.transform,
              bf = ff.containerWidth,
              ef = ff.iconWidth,
              Lf = {
                transform: "translate(".concat(bf / 2, " 256)")
              },
              nf = "translate(".concat(32 * If.x, ", ").concat(32 * If.y, ") "),
              Ef = "scale(".concat(If.size / 16 * (If.flipX ? -1 : 1), ", ").concat(If.size / 16 * (If.flipY ? -1 : 1), ") "),
              df = "rotate(".concat(If.rotate, " 0 0)"),
              sf = {
                outer: Lf,
                inner: {
                  transform: "".concat(nf, " ").concat(Ef, " ").concat(df)
                },
                path: {
                  transform: "translate(".concat(ef / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: af({}, sf.outer),
              children: [{
                tag: "g",
                attributes: af({}, sf.inner),
                children: [{
                  tag: tf.icon.tag,
                  children: tf.icon.children,
                  attributes: af(af({}, tf.icon.attributes), sf.path)
                }]
              }]
            }
          }
        }
      },
      fe = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function te(ff) {
      var tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ff.attributes && (ff.attributes.fill || tf) && (ff.attributes.fill = "black"), ff
    }
    var Ie = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ff, tf) {
              var If = tf.getAttribute("data-fa-mask"),
                bf = If ? mI(If.split(" ").map((function(ff) {
                  return ff.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return bf.prefix || (bf.prefix = jI()), ff.mask = bf, ff.maskId = tf.getAttribute("data-fa-mask-id"), ff
            }
          }
        },
        provides: function(ff) {
          ff.generateAbstractMask = function(ff) {
            var tf, If = ff.children,
              bf = ff.attributes,
              ef = ff.main,
              Lf = ff.mask,
              nf = ff.maskId,
              Ef = ff.transform,
              df = ef.width,
              sf = ef.icon,
              Df = Lf.width,
              zf = Lf.icon,
              uf = function(ff) {
                var tf = ff.transform,
                  If = ff.containerWidth,
                  bf = ff.iconWidth,
                  ef = {
                    transform: "translate(".concat(If / 2, " 256)")
                  },
                  Lf = "translate(".concat(32 * tf.x, ", ").concat(32 * tf.y, ") "),
                  nf = "scale(".concat(tf.size / 16 * (tf.flipX ? -1 : 1), ", ").concat(tf.size / 16 * (tf.flipY ? -1 : 1), ") "),
                  Ef = "rotate(".concat(tf.rotate, " 0 0)");
                return {
                  outer: ef,
                  inner: {
                    transform: "".concat(Lf, " ").concat(nf, " ").concat(Ef)
                  },
                  path: {
                    transform: "translate(".concat(bf / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Ef,
                containerWidth: Df,
                iconWidth: df
              }),
              Xf = {
                tag: "rect",
                attributes: af(af({}, fe), {}, {
                  fill: "white"
                })
              },
              of = sf.children ? {
                children: sf.children.map(te)
              } : {},
              Cf = {
                tag: "g",
                attributes: af({}, uf.inner),
                children: [te(af({
                  tag: sf.tag,
                  attributes: af(af({}, sf.attributes), uf.path)
                }, of))]
              },
              wf = {
                tag: "g",
                attributes: af({}, uf.outer),
                children: [Cf]
              },
              Uf = "mask-".concat(nf || gt()),
              Jf = "clip-".concat(nf || gt()),
              rf = {
                tag: "mask",
                attributes: af(af({}, fe), {}, {
                  id: Uf,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Xf, wf]
              },
              Tf = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Jf
                  },
                  children: (tf = zf, "g" === tf.tag ? tf.children : [tf])
                }, rf]
              };
            return If.push(Tf, {
              tag: "rect",
              attributes: af({
                fill: "currentColor",
                "clip-path": "url(#".concat(Jf, ")"),
                mask: "url(#".concat(Uf, ")")
              }, fe)
            }), {
              children: If,
              attributes: bf
            }
          }
        }
      },
      be = {
        provides: function(ff) {
          var tf = !1;
          kf.matchMedia && (tf = kf.matchMedia("(prefers-reduced-motion: reduce)").matches), ff.missingIconAbstract = function() {
            var ff = [],
              If = {
                fill: "currentColor"
              },
              bf = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ff.push({
              tag: "path",
              attributes: af(af({}, If), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var ef = af(af({}, bf), {}, {
                attributeName: "opacity"
              }),
              Lf = {
                tag: "circle",
                attributes: af(af({}, If), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return tf || Lf.children.push({
              tag: "animate",
              attributes: af(af({}, bf), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: af(af({}, ef), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ff.push(Lf), ff.push({
              tag: "path",
              attributes: af(af({}, If), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: tf ? [] : [{
                tag: "animate",
                attributes: af(af({}, ef), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), tf || ff.push({
              tag: "path",
              attributes: af(af({}, If), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: af(af({}, ef), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: ff
            }
          }
        }
      };
    ! function(ff, tf) {
      var If = tf.mixoutsTo;
      GI = ff, ZI = {}, Object.keys(xI).forEach((function(ff) {
        -1 === iI.indexOf(ff) && delete xI[ff]
      })), GI.forEach((function(ff) {
        var tf = ff.mixout ? ff.mixout() : {};
        if (Object.keys(tf).forEach((function(ff) {
            "function" === typeof tf[ff] && (If[ff] = tf[ff]), "object" === zf(tf[ff]) && Object.keys(tf[ff]).forEach((function(bf) {
              If[ff] || (If[ff] = {}), If[ff][bf] = tf[ff][bf]
            }))
          })), ff.hooks) {
          var bf = ff.hooks();
          Object.keys(bf).forEach((function(ff) {
            ZI[ff] || (ZI[ff] = []), ZI[ff].push(bf[ff])
          }))
        }
        ff.provides && ff.provides(xI)
      }))
    }([LI, jb, Rb, Pb, yb, gb, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              Tb(), pb = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Kb(MI("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            kb && kb.disconnect()
          },
          watch: function(ff) {
            var tf = ff.observeMutationsRoot;
            pb ? Ob() : Kb(MI("mutationObserverCallbacks", {
              observeMutationsRoot: tf
            }))
          }
        }
      }
    }, Hb, Ie, be, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ff, tf) {
            var If = tf.getAttribute("data-fa-symbol"),
              bf = null !== If && ("" === If || If);
            return ff.symbol = bf, ff
          }
        }
      }
    }], {
      mixoutsTo: HI
    });
    var ee = HI.noAuto,
      Le = HI.config,
      ne = HI.library,
      Ee = HI.dom,
      ae = HI.parse,
      de = HI.findIconDefinition,
      ce = HI.toHtml,
      se = HI.icon,
      De = HI.layer,
      ze = HI.text,
      ue = HI.counter
  },
  8932: ff => {
    ff.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);