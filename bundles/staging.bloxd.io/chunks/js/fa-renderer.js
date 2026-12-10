/*! For license information please see usu52f.fa-renderer.2adea422.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  9011: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      FontAwesomeIcon: () => ys
    });
    var us = Gs(9005),
      ns = Gs(7244),
      cs = Gs.n(ns),
      Es = Gs(67);

    function Ks(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function bs(ss, ws, Gs) {
      return (ws = function(ss) {
        var ws = function(ss, ws) {
          if ("object" != typeof ss || !ss) return ss;
          var Gs = ss[Symbol.toPrimitive];
          if (void 0 !== Gs) {
            var us = Gs.call(ss, ws || "default");
            if ("object" != typeof us) return us;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ws ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == typeof ws ? ws : ws + ""
      }(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function os(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Zs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? os(Object(Gs), !0).forEach((function(ws) {
          bs(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : os(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Us(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || qs(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ps(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Ks(ss)
      }(ss) || function(ss) {
        if ("undefined" != typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || qs(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xs(ss) {
      return xs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, xs(ss)
    }

    function qs(ss, ws) {
      if (ss) {
        if ("string" == typeof ss) return Ks(ss, ws);
        var Gs = {}.toString.call(ss).slice(8, -1);
        return "Object" === Gs && ss.constructor && (Gs = ss.constructor.name), "Map" === Gs || "Set" === Gs ? Array.from(ss) : "Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs) ? Ks(ss, ws) : void 0
      }
    }
    var ks;
    try {
      var Qs = Gs(9013);
      ks = Qs.version
    } catch (zs) {
      ks = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function Ms(ss) {
      var ws = ss.beat,
        Gs = ss.fade,
        us = ss.beatFade,
        ns = ss.bounce,
        cs = ss.shake,
        Es = ss.flash,
        Ks = ss.spin,
        os = ss.spinPulse,
        Zs = ss.spinReverse,
        Ps = ss.pulse,
        xs = ss.fixedWidth,
        qs = ss.inverse,
        Qs = ss.border,
        Ms = ss.listItem,
        ls = ss.flip,
        Cs = ss.size,
        ms = ss.rotation,
        gs = ss.pull,
        rs = ss.swapOpacity,
        Ds = ss.rotateBy,
        ys = ss.widthAuto,
        Fs = function(ss, ws) {
          for (var Gs = Us(ss.split("-"), 2), us = Gs[0], ns = Gs[1], cs = Us(ws.split("-"), 2), Es = cs[0], Ks = cs[1], bs = us.split("."), os = Es.split("."), Zs = 0; Zs < Math.max(bs.length, os.length); Zs++) {
            var Ps = bs[Zs] || "0",
              xs = os[Zs] || "0",
              qs = parseInt(Ps, 10),
              ks = parseInt(xs, 10);
            if (qs !== ks) return qs > ks
          }
          for (var Qs = 0; Qs < Math.max(bs.length, os.length); Qs++) {
            var Ms = bs[Qs] || "0",
              ls = os[Qs] || "0";
            if (Ms !== ls && Ms.length !== ls.length) return Ms.length < ls.length
          }
          return !(ns && !Ks)
        }(ks, "7.0.0"),
        zs = bs(bs(bs(bs(bs(bs({
          "fa-beat": ws,
          "fa-fade": Gs,
          "fa-beat-fade": us,
          "fa-bounce": ns,
          "fa-shake": cs,
          "fa-flash": Es,
          "fa-spin": Ks,
          "fa-spin-reverse": Zs,
          "fa-spin-pulse": os,
          "fa-pulse": Ps,
          "fa-fw": xs,
          "fa-inverse": qs,
          "fa-border": Qs,
          "fa-li": Ms,
          "fa-flip": !0 === ls,
          "fa-flip-horizontal": "horizontal" === ls || "both" === ls,
          "fa-flip-vertical": "vertical" === ls || "both" === ls
        }, "fa-".concat(Cs), "undefined" !== typeof Cs && null !== Cs), "fa-rotate-".concat(ms), "undefined" !== typeof ms && null !== ms && 0 !== ms), "fa-pull-".concat(gs), "undefined" !== typeof gs && null !== gs), "fa-swap-opacity", rs), "fa-rotate-by", Fs && Ds), "fa-width-auto", Fs && ys);
      return Object.keys(zs).map((function(ss) {
        return zs[ss] ? ss : null
      })).filter((function(ss) {
        return ss
      }))
    }

    function ls(ss) {
      return ws = ss, (ws -= 0) === ws ? ss : (ss = ss.replace(/[\-_\s]+(.)?/g, (function(ss, ws) {
        return ws ? ws.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ss.substr(1);
      var ws
    }
    var Cs = ["style"];
    var ms = !1;
    try {
      ms = !0
    } catch (zs) {}

    function gs(ss) {
      return ss && "object" === xs(ss) && ss.prefix && ss.iconName && ss.icon ? ss : us.parse.icon ? us.parse.icon(ss) : null === ss ? null : ss && "object" === xs(ss) && ss.prefix && ss.iconName ? ss : Array.isArray(ss) && 2 === ss.length ? {
        prefix: ss[0],
        iconName: ss[1]
      } : "string" === typeof ss ? {
        prefix: "fas",
        iconName: ss
      } : void 0
    }

    function rs(ss, ws) {
      return Array.isArray(ws) && ws.length > 0 || !Array.isArray(ws) && ws ? bs({}, ss, ws) : {}
    }
    var Ds = {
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
      ys = Es.forwardRef((function(ss, ws) {
        var Gs = Zs(Zs({}, Ds), ss),
          ns = Gs.icon,
          cs = Gs.mask,
          Es = Gs.symbol,
          Ks = Gs.className,
          bs = Gs.title,
          os = Gs.titleId,
          Us = Gs.maskId,
          xs = gs(ns),
          qs = rs("classes", [].concat(Ps(Ms(Gs)), Ps((Ks || "").split(" ")))),
          ks = rs("transform", "string" === typeof Gs.transform ? us.parse.transform(Gs.transform) : Gs.transform),
          Qs = rs("mask", gs(cs)),
          ls = (0, us.icon)(xs, Zs(Zs(Zs(Zs({}, qs), ks), Qs), {}, {
            symbol: Es,
            title: bs,
            titleId: os,
            maskId: Us
          }));
        if (!ls) return function() {
          var ss;
          !ms && console && "function" === typeof console.error && (ss = console).error.apply(ss, arguments)
        }("Could not find icon", xs), null;
        var Cs = ls.abstract,
          ys = {
            ref: ws
          };
        return Object.keys(Gs).forEach((function(ss) {
          Ds.hasOwnProperty(ss) || (ys[ss] = Gs[ss])
        })), Fs(Cs[0], ys)
      }));
    ys.displayName = "FontAwesomeIcon", ys.propTypes = {
      beat: cs().bool,
      border: cs().bool,
      beatFade: cs().bool,
      bounce: cs().bool,
      className: cs().string,
      fade: cs().bool,
      flash: cs().bool,
      mask: cs().oneOfType([cs().object, cs().array, cs().string]),
      maskId: cs().string,
      fixedWidth: cs().bool,
      inverse: cs().bool,
      flip: cs().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: cs().oneOfType([cs().object, cs().array, cs().string]),
      listItem: cs().bool,
      pull: cs().oneOf(["right", "left"]),
      pulse: cs().bool,
      rotation: cs().oneOf([0, 90, 180, 270]),
      rotateBy: cs().bool,
      shake: cs().bool,
      size: cs().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: cs().bool,
      spinPulse: cs().bool,
      spinReverse: cs().bool,
      symbol: cs().oneOfType([cs().bool, cs().string]),
      title: cs().string,
      titleId: cs().string,
      transform: cs().oneOfType([cs().string, cs().object]),
      swapOpacity: cs().bool,
      widthAuto: cs().bool
    };
    var Fs = function ss(ws, Gs) {
      var us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Gs) return Gs;
      var ns = (Gs.children || []).map((function(Gs) {
          return ss(ws, Gs)
        })),
        cs = Object.keys(Gs.attributes || {}).reduce((function(ss, ws) {
          var us = Gs.attributes[ws];
          switch (ws) {
            case "class":
              ss.attrs.className = us, delete Gs.attributes.class;
              break;
            case "style":
              ss.attrs.style = us.split(";").map((function(ss) {
                return ss.trim()
              })).filter((function(ss) {
                return ss
              })).reduce((function(ss, ws) {
                var Gs, us = ws.indexOf(":"),
                  ns = ls(ws.slice(0, us)),
                  cs = ws.slice(us + 1).trim();
                return ns.startsWith("webkit") ? ss[(Gs = ns, Gs.charAt(0).toUpperCase() + Gs.slice(1))] = cs : ss[ns] = cs, ss
              }), {});
              break;
            default:
              0 === ws.indexOf("aria-") || 0 === ws.indexOf("data-") ? ss.attrs[ws.toLowerCase()] = us : ss.attrs[ls(ws)] = us
          }
          return ss
        }), {
          attrs: {}
        }),
        Es = us.style,
        Ks = void 0 === Es ? {} : Es,
        bs = function(ss, ws) {
          if (null == ss) return {};
          var Gs, us, ns = function(ss, ws) {
            if (null == ss) return {};
            var Gs = {};
            for (var us in ss)
              if ({}.hasOwnProperty.call(ss, us)) {
                if (-1 !== ws.indexOf(us)) continue;
                Gs[us] = ss[us]
              } return Gs
          }(ss, ws);
          if (Object.getOwnPropertySymbols) {
            var cs = Object.getOwnPropertySymbols(ss);
            for (us = 0; us < cs.length; us++) Gs = cs[us], -1 === ws.indexOf(Gs) && {}.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
          }
          return ns
        }(us, Cs);
      return cs.attrs.style = Zs(Zs({}, cs.attrs.style), Ks), ws.apply(void 0, [Gs.tag, Zs(Zs({}, cs.attrs), bs)].concat(Ps(ns)))
    }.bind(null, Es.createElement)
  },
  7247: (ss, ws, Gs) => {
    var us = Gs(7252);

    function ns() {}

    function cs() {}
    cs.resetWarningCache = ns, ss.exports = function() {
      function ss(ss, ws, Gs, ns, cs, Es) {
        if (Es !== us) {
          var Ks = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ks.name = "Invariant Violation", Ks
        }
      }

      function ws() {
        return ss
      }
      ss.isRequired = ss;
      var Gs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: ws,
        element: ss,
        elementType: ss,
        instanceOf: ws,
        node: ss,
        objectOf: ws,
        oneOf: ws,
        oneOfType: ws,
        shape: ws,
        exact: ws,
        checkPropTypes: cs,
        resetWarningCache: ns
      };
      return Gs.PropTypes = Gs, Gs
    }
  },
  7244: (ss, ws, Gs) => {
    ss.exports = Gs(7247)()
  },
  7252: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9005: (ss, ws, Gs) => {
    function us(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function ns(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, Us(us.key), us)
      }
    }

    function cs(ss, ws) {
      var Gs = "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
      if (!Gs) {
        if (Array.isArray(ss) || (Gs = xs(ss)) || ws && ss && "number" == typeof ss.length) {
          Gs && (ss = Gs);
          var us = 0,
            ns = function() {};
          return {
            s: ns,
            n: function() {
              return us >= ss.length ? {
                done: !0
              } : {
                done: !1,
                value: ss[us++]
              }
            },
            e: function(ss) {
              throw ss
            },
            f: ns
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var cs, Es = !0,
        Ks = !1;
      return {
        s: function() {
          Gs = Gs.call(ss)
        },
        n: function() {
          var ss = Gs.next();
          return Es = ss.done, ss
        },
        e: function(ss) {
          Ks = !0, cs = ss
        },
        f: function() {
          try {
            Es || null == Gs.return || Gs.return()
          } finally {
            if (Ks) throw cs
          }
        }
      }
    }

    function Es(ss, ws, Gs) {
      return (ws = Us(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Ks(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function bs(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Ks(Object(Gs), !0).forEach((function(ws) {
          Es(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Ks(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function os(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != Gs) {
          var us, ns, cs, Es, Ks = [],
            bs = !0,
            os = !1;
          try {
            if (cs = (Gs = Gs.call(ss)).next, 0 === ws) {
              if (Object(Gs) !== Gs) return;
              bs = !1
            } else
              for (; !(bs = (us = cs.call(Gs)).done) && (Ks.push(us.value), Ks.length !== ws); bs = !0);
          } catch (ss) {
            os = !0, ns = ss
          } finally {
            try {
              if (!bs && null != Gs.return && (Es = Gs.return(), Object(Es) !== Es)) return
            } finally {
              if (os) throw ns
            }
          }
          return Ks
        }
      }(ss, ws) || xs(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Zs(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return us(ss)
      }(ss) || function(ss) {
        if ("undefined" != typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || xs(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Us(ss) {
      var ws = function(ss, ws) {
        if ("object" != typeof ss || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != typeof us) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == typeof ws ? ws : ws + ""
    }

    function Ps(ss) {
      return Ps = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ps(ss)
    }

    function xs(ss, ws) {
      if (ss) {
        if ("string" == typeof ss) return us(ss, ws);
        var Gs = {}.toString.call(ss).slice(8, -1);
        return "Object" === Gs && ss.constructor && (Gs = ss.constructor.name), "Map" === Gs || "Set" === Gs ? Array.from(ss) : "Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs) ? us(ss, ws) : void 0
      }
    }
    Gs.r(ws), Gs.d(ws, {
      api: () => iG,
      config: () => cn,
      counter: () => xn,
      dom: () => Jn,
      findIconDefinition: () => jn,
      icon: () => Zn,
      layer: () => Un,
      library: () => En,
      noAuto: () => nn,
      parse: () => Kn,
      text: () => Pn,
      toHtml: () => bn
    });
    var qs = function() {},
      ks = {},
      Qs = {},
      Ms = null,
      ls = {
        mark: qs,
        measure: qs
      };
    try {
      "undefined" !== typeof window && (ks = window), "undefined" !== typeof document && (Qs = document), "undefined" !== typeof MutationObserver && (Ms = MutationObserver), "undefined" !== typeof performance && (ls = performance)
    } catch (Ys) {}
    var Cs, ms, gs = (ks.navigator || {}).userAgent,
      rs = void 0 === gs ? "" : gs,
      Ds = ks,
      ys = Qs,
      Fs = Ms,
      zs = ls,
      Os = (Ds.document, !!ys.documentElement && !!ys.head && "function" === typeof ys.addEventListener && "function" === typeof ys.createElement),
      Is = ~rs.indexOf("MSIE") || ~rs.indexOf("Trident/"),
      es = {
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
      Bs = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Hs = "classic",
      Ts = "duotone",
      hs = "sharp",
      Ss = "sharp-duotone",
      ts = "chisel",
      Rs = "etch",
      Ws = "graphite",
      Vs = "jelly",
      Ls = "jelly-duo",
      ps = "jelly-fill",
      vs = "notdog",
      Ys = "notdog-duo",
      as = "slab",
      fs = "slab-press",
      Ns = "thumbprint",
      Xs = "utility",
      As = "utility-duo",
      ds = "utility-fill",
      is = "whiteboard",
      sw = [Hs, Ts, hs, Ss, ts, Rs, Ws, Vs, Ls, ps, vs, Ys, as, fs, Ns, Xs, As, ds, is],
      ww = (Es(Es(Es(Es(Es(Es(Es(Es(Es(Es(Cs = {}, Hs, "Classic"), Ts, "Duotone"), hs, "Sharp"), Ss, "Sharp Duotone"), ts, "Chisel"), Rs, "Etch"), Ws, "Graphite"), Vs, "Jelly"), Ls, "Jelly Duo"), ps, "Jelly Fill"), Es(Es(Es(Es(Es(Es(Es(Es(Es(Cs, vs, "Notdog"), Ys, "Notdog Duo"), as, "Slab"), fs, "Slab Press"), Ns, "Thumbprint"), Xs, "Utility"), As, "Utility Duo"), ds, "Utility Fill"), is, "Whiteboard"), new Map([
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
      Gw = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      uw = {
        fak: "kit",
        "fa-kit": "kit"
      },
      nw = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Ew = (Es(Es({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Jw = {
        "kit-duotone": "fakd"
      },
      Kw = "duotone-group",
      jw = "swap-opacity",
      bw = "primary",
      ow = "secondary",
      Zw = (Es(Es(Es(Es(Es(Es(Es(Es(Es(Es(ms = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Es(Es(Es(Es(Es(Es(Es(Es(Es(ms, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Es(Es({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Uw = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      Pw = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      xw = Pw.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      qw = [].concat(Zs(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Kw, jw, bw, ow]).concat(Pw.map((function(ss) {
        return "".concat(ss, "x")
      }))).concat(xw.map((function(ss) {
        return "w-".concat(ss)
      }))),
      kw = "___FONT_AWESOME___",
      Qw = "svg-inline--fa",
      Mw = "data-fa-i2svg",
      lw = "data-fa-pseudo-element",
      Cw = "data-prefix",
      mw = "data-icon",
      gw = "fontawesome-i2svg",
      rw = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Dw = ["::before", "::after", ":before", ":after"],
      yw = function() {
        try {
          return !0
        } catch (ss) {
          return !1
        }
      }();

    function Fw(ss) {
      return new Proxy(ss, {
        get: function(ss, ws) {
          return ws in ss ? ss[ws] : ss[Hs]
        }
      })
    }
    var zw = bs({}, es);
    zw[Hs] = bs(bs(bs(bs({}, {
      "fa-duotone": "duotone"
    }), es[Hs]), uw), nw);
    var Ow = Fw(zw),
      Iw = bs({}, {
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
    Iw[Hs] = bs(bs(bs(bs({}, {
      duotone: "fad"
    }), Iw[Hs]), Ew), Jw);
    var ew = Fw(Iw),
      Bw = bs({}, Zw);
    Bw[Hs] = bs(bs({}, Bw[Hs]), {
      fak: "fa-kit"
    });
    var Hw = Fw(Bw),
      Tw = bs({}, {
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
    Tw[Hs] = bs(bs({}, Tw[Hs]), {
      "fa-kit": "fak"
    });
    Fw(Tw);
    var hw = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Sw = "fa-layers-text",
      tw = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Rw = (Fw(bs({}, {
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
      Ww = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      Vw = [].concat(Zs(["kit"]), Zs(qw)),
      Lw = Ds.FontAwesomeConfig || {};
    if (ys && "function" === typeof ys.querySelector) {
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
      ].forEach((function(ss) {
        var ws = os(ss, 2),
          Gs = ws[0],
          us = ws[1],
          ns = function(ss) {
            return "" === ss || "false" !== ss && ("true" === ss || ss)
          }(function(ss) {
            var ws = ys.querySelector("script[" + ss + "]");
            if (ws) return ws.getAttribute(ss)
          }(Gs));
        void 0 !== ns && null !== ns && (Lw[us] = ns)
      }))
    }
    var pw = {
      styleDefault: "solid",
      familyDefault: Hs,
      cssPrefix: "fa",
      replacementClass: Qw,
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
    Lw.familyPrefix && (Lw.cssPrefix = Lw.familyPrefix);
    var vw = bs(bs({}, pw), Lw);
    vw.autoReplaceSvg || (vw.observeMutations = !1);
    var Yw = {};
    Object.keys(pw).forEach((function(ss) {
      Object.defineProperty(Yw, ss, {
        enumerable: !0,
        set: function(ws) {
          vw[ss] = ws, aw.forEach((function(ss) {
            return ss(Yw)
          }))
        },
        get: function() {
          return vw[ss]
        }
      })
    })), Object.defineProperty(Yw, "familyPrefix", {
      enumerable: !0,
      set: function(ss) {
        vw.cssPrefix = ss, aw.forEach((function(ss) {
          return ss(Yw)
        }))
      },
      get: function() {
        return vw.cssPrefix
      }
    }), Ds.FontAwesomeConfig = Yw;
    var aw = [];
    var fw = 16,
      Nw = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function Xw() {
      for (var ss = 12, ws = ""; ss-- > 0;) ws += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return ws
    }

    function Aw(ss) {
      for (var ws = [], Gs = (ss || []).length >>> 0; Gs--;) ws[Gs] = ss[Gs];
      return ws
    }

    function dw(ss) {
      return ss.classList ? Aw(ss.classList) : (ss.getAttribute("class") || "").split(" ").filter((function(ss) {
        return ss
      }))
    }

    function iw(ss) {
      return "".concat(ss).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function sG(ss) {
      return Object.keys(ss || {}).reduce((function(ws, Gs) {
        return ws + "".concat(Gs, ": ").concat(ss[Gs].trim(), ";")
      }), "")
    }

    function wG(ss) {
      return ss.size !== Nw.size || ss.x !== Nw.x || ss.y !== Nw.y || ss.rotate !== Nw.rotate || ss.flipX || ss.flipY
    }

    function GG() {
      var ss = "fa",
        ws = Qw,
        Gs = Yw.cssPrefix,
        us = Yw.replacementClass,
        ns = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Gs !== ss || us !== ws) {
        var cs = new RegExp("\\.".concat(ss, "\\-"), "g"),
          Es = new RegExp("\\--".concat(ss, "\\-"), "g"),
          Ks = new RegExp("\\.".concat(ws), "g");
        ns = ns.replace(cs, ".".concat(Gs, "-")).replace(Es, "--".concat(Gs, "-")).replace(Ks, ".".concat(us))
      }
      return ns
    }
    var uG = !1;

    function nG() {
      Yw.autoAddCss && !uG && (! function(ss) {
        if (ss && Os) {
          var ws = ys.createElement("style");
          ws.setAttribute("type", "text/css"), ws.innerHTML = ss;
          for (var Gs = ys.head.childNodes, us = null, ns = Gs.length - 1; ns > -1; ns--) {
            var cs = Gs[ns],
              Es = (cs.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Es) > -1 && (us = cs)
          }
          ys.head.insertBefore(ws, us)
        }
      }(GG()), uG = !0)
    }
    var cG = {
        mixout: function() {
          return {
            dom: {
              css: GG,
              insertCss: nG
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              nG()
            },
            beforeI2svg: function() {
              nG()
            }
          }
        }
      },
      EG = Ds || {};
    EG[kw] || (EG[kw] = {}), EG[kw].styles || (EG[kw].styles = {}), EG[kw].hooks || (EG[kw].hooks = {}), EG[kw].shims || (EG[kw].shims = []);
    var JG = EG[kw],
      KG = [],
      jG = function() {
        ys.removeEventListener("DOMContentLoaded", jG), bG = 1, KG.map((function(ss) {
          return ss()
        }))
      },
      bG = !1;

    function oG(ss) {
      var ws = ss.tag,
        Gs = ss.attributes,
        us = void 0 === Gs ? {} : Gs,
        ns = ss.children,
        cs = void 0 === ns ? [] : ns;
      return "string" === typeof ss ? iw(ss) : "<".concat(ws, " ").concat(function(ss) {
        return Object.keys(ss || {}).reduce((function(ws, Gs) {
          return ws + "".concat(Gs, '="').concat(iw(ss[Gs]), '" ')
        }), "").trim()
      }(us), ">").concat(cs.map(oG).join(""), "</").concat(ws, ">")
    }

    function ZG(ss, ws, Gs) {
      if (ss && ss[ws] && ss[ws][Gs]) return {
        prefix: ws,
        iconName: Gs,
        icon: ss[ws][Gs]
      }
    }
    Os && ((bG = (ys.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(ys.readyState)) || ys.addEventListener("DOMContentLoaded", jG));
    var UG = function(ss, ws, Gs, us) {
      var ns, cs, Es, Ks = Object.keys(ss),
        bs = Ks.length,
        os = void 0 !== us ? function(ss, ws) {
          return function(Gs, us, ns, cs) {
            return ss.call(ws, Gs, us, ns, cs)
          }
        }(ws, us) : ws;
      for (void 0 === Gs ? (ns = 1, Es = ss[Ks[0]]) : (ns = 0, Es = Gs); ns < bs; ns++) Es = os(Es, ss[cs = Ks[ns]], cs, ss);
      return Es
    };

    function PG(ss) {
      return 1 !== Zs(ss).length ? null : ss.codePointAt(0).toString(16)
    }

    function xG(ss) {
      return Object.keys(ss).reduce((function(ws, Gs) {
        var us = ss[Gs];
        return !!us.icon ? ws[us.iconName] = us.icon : ws[Gs] = us, ws
      }), {})
    }

    function qG(ss, ws) {
      var Gs = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        us = void 0 !== Gs && Gs,
        ns = xG(ws);
      "function" !== typeof JG.hooks.addPack || us ? JG.styles[ss] = bs(bs({}, JG.styles[ss] || {}), ns) : JG.hooks.addPack(ss, xG(ws)), "fas" === ss && qG("fa", ws)
    }
    var kG = JG.styles,
      QG = JG.shims,
      MG = Object.keys(Hw),
      lG = MG.reduce((function(ss, ws) {
        return ss[ws] = Object.keys(Hw[ws]), ss
      }), {}),
      CG = null,
      mG = {},
      gG = {},
      rG = {},
      DG = {},
      yG = {};

    function FG(ss, ws) {
      var Gs, us = ws.split("-"),
        ns = us[0],
        cs = us.slice(1).join("-");
      return ns !== ss || "" === cs || (Gs = cs, ~Vw.indexOf(Gs)) ? null : cs
    }
    var zG, OG = function() {
      var ss = function(ss) {
        return UG(kG, (function(ws, Gs, us) {
          return ws[us] = UG(Gs, ss, {}), ws
        }), {})
      };
      mG = ss((function(ss, ws, Gs) {
        (ws[3] && (ss[ws[3]] = Gs), ws[2]) && ws[2].filter((function(ss) {
          return "number" === typeof ss
        })).forEach((function(ws) {
          ss[ws.toString(16)] = Gs
        }));
        return ss
      })), gG = ss((function(ss, ws, Gs) {
        (ss[Gs] = Gs, ws[2]) && ws[2].filter((function(ss) {
          return "string" === typeof ss
        })).forEach((function(ws) {
          ss[ws] = Gs
        }));
        return ss
      })), yG = ss((function(ss, ws, Gs) {
        var us = ws[2];
        return ss[Gs] = Gs, us.forEach((function(ws) {
          ss[ws] = Gs
        })), ss
      }));
      var ws = "far" in kG || Yw.autoFetchSvg,
        Gs = UG(QG, (function(ss, Gs) {
          var us = Gs[0],
            ns = Gs[1],
            cs = Gs[2];
          return "far" !== ns || ws || (ns = "fas"), "string" === typeof us && (ss.names[us] = {
            prefix: ns,
            iconName: cs
          }), "number" === typeof us && (ss.unicodes[us.toString(16)] = {
            prefix: ns,
            iconName: cs
          }), ss
        }), {
          names: {},
          unicodes: {}
        });
      rG = Gs.names, DG = Gs.unicodes, CG = TG(Yw.styleDefault, {
        family: Yw.familyDefault
      })
    };

    function IG(ss, ws) {
      return (mG[ss] || {})[ws]
    }

    function eG(ss, ws) {
      return (yG[ss] || {})[ws]
    }

    function BG(ss) {
      return rG[ss] || {
        prefix: null,
        iconName: null
      }
    }

    function HG() {
      return CG
    }
    zG = function(ss) {
      CG = TG(ss.styleDefault, {
        family: Yw.familyDefault
      })
    }, aw.push(zG), OG();

    function TG(ss) {
      var ws = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Gs = void 0 === ws ? Hs : ws,
        us = Ow[Gs][ss];
      if (Gs === Ts && !ss) return "fad";
      var ns = ew[Gs][ss] || ew[Gs][us],
        cs = ss in JG.styles ? ss : null;
      return ns || cs || null
    }

    function hG(ss) {
      return ss.sort().filter((function(ss, ws, Gs) {
        return Gs.indexOf(ss) === ws
      }))
    }
    var SG = Uw.concat(Gw);

    function tG(ss) {
      var ws = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Gs = void 0 !== ws && ws,
        us = null,
        ns = hG(ss.filter((function(ss) {
          return SG.includes(ss)
        }))),
        cs = hG(ss.filter((function(ss) {
          return !SG.includes(ss)
        }))),
        Es = os(ns.filter((function(ss) {
          return us = ss, !Bs.includes(ss)
        })), 1)[0],
        Ks = void 0 === Es ? null : Es,
        Zs = function(ss) {
          var ws = Hs,
            Gs = MG.reduce((function(ss, ws) {
              return ss[ws] = "".concat(Yw.cssPrefix, "-").concat(ws), ss
            }), {});
          return sw.forEach((function(us) {
            (ss.includes(Gs[us]) || ss.some((function(ss) {
              return lG[us].includes(ss)
            }))) && (ws = us)
          })), ws
        }(ns),
        Us = bs(bs({}, function(ss) {
          var ws = [],
            Gs = null;
          return ss.forEach((function(ss) {
            var us = FG(Yw.cssPrefix, ss);
            us ? Gs = us : ss && ws.push(ss)
          })), {
            iconName: Gs,
            rest: ws
          }
        }(cs)), {}, {
          prefix: TG(Ks, {
            family: Zs
          })
        });
      return bs(bs(bs({}, Us), function(ss) {
        var ws = ss.values,
          Gs = ss.family,
          us = ss.canonical,
          ns = ss.givenPrefix,
          cs = void 0 === ns ? "" : ns,
          Es = ss.styles,
          Ks = void 0 === Es ? {} : Es,
          bs = ss.config,
          os = void 0 === bs ? {} : bs,
          Zs = Gs === Ts,
          Us = ws.includes("fa-duotone") || ws.includes("fad"),
          Ps = "duotone" === os.familyDefault,
          xs = "fad" === us.prefix || "fa-duotone" === us.prefix;
        !Zs && (Us || Ps || xs) && (us.prefix = "fad");
        (ws.includes("fa-brands") || ws.includes("fab")) && (us.prefix = "fab");
        if (!us.prefix && RG.includes(Gs)) {
          if (Object.keys(Ks).find((function(ss) {
              return WG.includes(ss)
            })) || os.autoFetchSvg) {
            var qs = ww.get(Gs).defaultShortPrefixId;
            us.prefix = qs, us.iconName = eG(us.prefix, us.iconName) || us.iconName
          }
        }
        "fa" !== us.prefix && "fa" !== cs || (us.prefix = HG() || "fas");
        return us
      }({
        values: ss,
        family: Zs,
        styles: kG,
        config: Yw,
        canonical: Us,
        givenPrefix: us
      })), function(ss, ws, Gs) {
        var us = Gs.prefix,
          ns = Gs.iconName;
        if (ss || !us || !ns) return {
          prefix: us,
          iconName: ns
        };
        var cs = "fa" === ws ? BG(ns) : {},
          Es = eG(us, ns);
        ns = cs.iconName || Es || ns, "far" !== (us = cs.prefix || us) || kG.far || !kG.fas || Yw.autoFetchSvg || (us = "fas");
        return {
          prefix: us,
          iconName: ns
        }
      }(Gs, us, Us))
    }
    var RG = sw.filter((function(ss) {
        return ss !== Hs || ss !== Ts
      })),
      WG = Object.keys(Zw).filter((function(ss) {
        return ss !== Hs
      })).map((function(ss) {
        return Object.keys(Zw[ss])
      })).flat();
    var VG = function() {
        return function(ss, ws, Gs) {
          return ws && ns(ss.prototype, ws), Gs && ns(ss, Gs), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), ss
        }((function ss() {
          ! function(ss, ws) {
            if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
          }(this, ss), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ss = this, ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
            var ns = Gs.reduce(this._pullDefinitions, {});
            Object.keys(ns).forEach((function(ws) {
              ss.definitions[ws] = bs(bs({}, ss.definitions[ws] || {}), ns[ws]), qG(ws, ns[ws]);
              var Gs = Hw[Hs][ws];
              Gs && qG(Gs, ns[ws]), OG()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ss, ws) {
            var Gs = ws.prefix && ws.iconName && ws.icon ? {
              0: ws
            } : ws;
            return Object.keys(Gs).map((function(ws) {
              var us = Gs[ws],
                ns = us.prefix,
                cs = us.iconName,
                Es = us.icon,
                Ks = Es[2];
              ss[ns] || (ss[ns] = {}), Ks.length > 0 && Ks.forEach((function(ws) {
                "string" === typeof ws && (ss[ns][ws] = Es)
              })), ss[ns][cs] = Es
            })), ss
          }
        }])
      }(),
      LG = [],
      pG = {},
      vG = {},
      YG = Object.keys(vG);

    function aG(ss, ws) {
      for (var Gs = arguments.length, us = new Array(Gs > 2 ? Gs - 2 : 0), ns = 2; ns < Gs; ns++) us[ns - 2] = arguments[ns];
      return (pG[ss] || []).forEach((function(ss) {
        ws = ss.apply(null, [ws].concat(us))
      })), ws
    }

    function fG(ss) {
      for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
      (pG[ss] || []).forEach((function(ss) {
        ss.apply(null, Gs)
      }))
    }

    function NG() {
      var ss = arguments[0],
        ws = Array.prototype.slice.call(arguments, 1);
      return vG[ss] ? vG[ss].apply(null, ws) : void 0
    }

    function XG(ss) {
      "fa" === ss.prefix && (ss.prefix = "fas");
      var ws = ss.iconName,
        Gs = ss.prefix || HG();
      if (ws) return ws = eG(Gs, ws) || ws, ZG(AG.definitions, Gs, ws) || ZG(JG.styles, Gs, ws)
    }
    var AG = new VG,
      dG = {
        i2svg: function() {
          var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Os ? (fG("beforeI2svg", ss), NG("pseudoElements2svg", ss), NG("i2svg", ss)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ss, ws = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Gs = ws.autoReplaceSvgRoot;
          !1 === Yw.autoReplaceSvg && (Yw.autoReplaceSvg = !0), Yw.observeMutations = !0, ss = function() {
            su({
              autoReplaceSvgRoot: Gs
            }), fG("watch", ws)
          }, Os && (bG ? setTimeout(ss, 0) : KG.push(ss))
        }
      },
      iG = {
        noAuto: function() {
          Yw.autoReplaceSvg = !1, Yw.observeMutations = !1, fG("noAuto")
        },
        config: Yw,
        dom: dG,
        parse: {
          icon: function(ss) {
            if (null === ss) return null;
            if ("object" === Ps(ss) && ss.prefix && ss.iconName) return {
              prefix: ss.prefix,
              iconName: eG(ss.prefix, ss.iconName) || ss.iconName
            };
            if (Array.isArray(ss) && 2 === ss.length) {
              var ws = 0 === ss[1].indexOf("fa-") ? ss[1].slice(3) : ss[1],
                Gs = TG(ss[0]);
              return {
                prefix: Gs,
                iconName: eG(Gs, ws) || ws
              }
            }
            if ("string" === typeof ss && (ss.indexOf("".concat(Yw.cssPrefix, "-")) > -1 || ss.match(hw))) {
              var us = tG(ss.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: us.prefix || HG(),
                iconName: eG(us.prefix, us.iconName) || us.iconName
              }
            }
            if ("string" === typeof ss) {
              var ns = HG();
              return {
                prefix: ns,
                iconName: eG(ns, ss) || ss
              }
            }
          }
        },
        library: AG,
        findIconDefinition: XG,
        toHtml: oG
      },
      su = function() {
        var ss = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          ws = void 0 === ss ? ys : ss;
        (Object.keys(JG.styles).length > 0 || Yw.autoFetchSvg) && Os && Yw.autoReplaceSvg && iG.dom.i2svg({
          node: ws
        })
      };

    function wu(ss, ws) {
      return Object.defineProperty(ss, "abstract", {
        get: ws
      }), Object.defineProperty(ss, "html", {
        get: function() {
          return ss.abstract.map((function(ss) {
            return oG(ss)
          }))
        }
      }), Object.defineProperty(ss, "node", {
        get: function() {
          if (Os) {
            var ws = ys.createElement("div");
            return ws.innerHTML = ss.html, ws.children
          }
        }
      }), ss
    }

    function Gu(ss) {
      var ws = ss.icons,
        Gs = ws.main,
        us = ws.mask,
        ns = ss.prefix,
        cs = ss.iconName,
        Es = ss.transform,
        Ks = ss.symbol,
        os = ss.maskId,
        Zs = ss.extra,
        Us = ss.watchable,
        Ps = void 0 !== Us && Us,
        xs = us.found ? us : Gs,
        qs = xs.width,
        ks = xs.height,
        Qs = [Yw.replacementClass, cs ? "".concat(Yw.cssPrefix, "-").concat(cs) : ""].filter((function(ss) {
          return -1 === Zs.classes.indexOf(ss)
        })).filter((function(ss) {
          return "" !== ss || !!ss
        })).concat(Zs.classes).join(" "),
        Ms = {
          children: [],
          attributes: bs(bs({}, Zs.attributes), {}, {
            "data-prefix": ns,
            "data-icon": cs,
            class: Qs,
            role: Zs.attributes.role || "img",
            viewBox: "0 0 ".concat(qs, " ").concat(ks)
          })
        };
      (function(ss) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(ws) {
          return ws in ss
        }))
      })(Zs.attributes) || Zs.attributes["aria-hidden"] || (Ms.attributes["aria-hidden"] = "true"), Ps && (Ms.attributes[Mw] = "");
      var ls = bs(bs({}, Ms), {}, {
          prefix: ns,
          iconName: cs,
          main: Gs,
          mask: us,
          maskId: os,
          transform: Es,
          symbol: Ks,
          styles: bs({}, Zs.styles)
        }),
        Cs = us.found && Gs.found ? NG("generateAbstractMask", ls) || {
          children: [],
          attributes: {}
        } : NG("generateAbstractIcon", ls) || {
          children: [],
          attributes: {}
        },
        ms = Cs.children,
        gs = Cs.attributes;
      return ls.children = ms, ls.attributes = gs, Ks ? function(ss) {
        var ws = ss.prefix,
          Gs = ss.iconName,
          us = ss.children,
          ns = ss.attributes,
          cs = ss.symbol,
          Es = !0 === cs ? "".concat(ws, "-").concat(Yw.cssPrefix, "-").concat(Gs) : cs;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: bs(bs({}, ns), {}, {
              id: Es
            }),
            children: us
          }]
        }]
      }(ls) : function(ss) {
        var ws = ss.children,
          Gs = ss.main,
          us = ss.mask,
          ns = ss.attributes,
          cs = ss.styles,
          Es = ss.transform;
        if (wG(Es) && Gs.found && !us.found) {
          var Ks = {
            x: Gs.width / Gs.height / 2,
            y: .5
          };
          ns.style = sG(bs(bs({}, cs), {}, {
            "transform-origin": "".concat(Ks.x + Es.x / 16, "em ").concat(Ks.y + Es.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: ns,
          children: ws
        }]
      }(ls)
    }

    function uu(ss) {
      var ws = ss.content,
        Gs = ss.width,
        us = ss.height,
        ns = ss.transform,
        cs = ss.extra,
        Es = ss.watchable,
        Ks = void 0 !== Es && Es,
        os = bs(bs({}, cs.attributes), {}, {
          class: cs.classes.join(" ")
        });
      Ks && (os[Mw] = "");
      var Zs = bs({}, cs.styles);
      wG(ns) && (Zs.transform = function(ss) {
        var ws = ss.transform,
          Gs = ss.width,
          us = void 0 === Gs ? 16 : Gs,
          ns = ss.height,
          cs = void 0 === ns ? 16 : ns,
          Es = ss.startCentered,
          Ks = void 0 !== Es && Es,
          bs = "";
        return bs += Ks && Is ? "translate(".concat(ws.x / fw - us / 2, "em, ").concat(ws.y / fw - cs / 2, "em) ") : Ks ? "translate(calc(-50% + ".concat(ws.x / fw, "em), calc(-50% + ").concat(ws.y / fw, "em)) ") : "translate(".concat(ws.x / fw, "em, ").concat(ws.y / fw, "em) "), bs += "scale(".concat(ws.size / fw * (ws.flipX ? -1 : 1), ", ").concat(ws.size / fw * (ws.flipY ? -1 : 1), ") "), bs + "rotate(".concat(ws.rotate, "deg) ")
      }({
        transform: ns,
        startCentered: !0,
        width: Gs,
        height: us
      }), Zs["-webkit-transform"] = Zs.transform);
      var Us = sG(Zs);
      Us.length > 0 && (os.style = Us);
      var Ps = [];
      return Ps.push({
        tag: "span",
        attributes: os,
        children: [ws]
      }), Ps
    }
    var nu = JG.styles;

    function cu(ss) {
      var ws = ss[0],
        Gs = ss[1],
        us = os(ss.slice(4), 1)[0];
      return {
        found: !0,
        width: ws,
        height: Gs,
        icon: Array.isArray(us) ? {
          tag: "g",
          attributes: {
            class: "".concat(Yw.cssPrefix, "-").concat(Ww.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Yw.cssPrefix, "-").concat(Ww.SECONDARY),
              fill: "currentColor",
              d: us[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Yw.cssPrefix, "-").concat(Ww.PRIMARY),
              fill: "currentColor",
              d: us[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: us
          }
        }
      }
    }
    var Eu = {
      found: !1,
      width: 512,
      height: 512
    };

    function Ju(ss, ws) {
      var Gs = ws;
      return "fa" === ws && null !== Yw.styleDefault && (ws = HG()), new Promise((function(us, ns) {
        if ("fa" === Gs) {
          var cs = BG(ss) || {};
          ss = cs.iconName || ss, ws = cs.prefix || ws
        }
        if (ss && ws && nu[ws] && nu[ws][ss]) return us(cu(nu[ws][ss]));
        ! function(ss, ws) {
          yw || Yw.showMissingIcons || !ss || console.error('Icon with name "'.concat(ss, '" and prefix "').concat(ws, '" is missing.'))
        }(ss, ws), us(bs(bs({}, Eu), {}, {
          icon: Yw.showMissingIcons && ss && NG("missingIconAbstract") || {}
        }))
      }))
    }
    var Ku = function() {},
      ju = Yw.measurePerformance && zs && zs.mark && zs.measure ? zs : {
        mark: Ku,
        measure: Ku
      },
      bu = 'FA "7.2.0"',
      ou = function(ss) {
        ju.mark("".concat(bu, " ").concat(ss, " ends")), ju.measure("".concat(bu, " ").concat(ss), "".concat(bu, " ").concat(ss, " begins"), "".concat(bu, " ").concat(ss, " ends"))
      },
      Zu = function(ss) {
        return ju.mark("".concat(bu, " ").concat(ss, " begins")),
          function() {
            return ou(ss)
          }
      },
      Uu = function() {};

    function Pu(ss) {
      return "string" === typeof(ss.getAttribute ? ss.getAttribute(Mw) : null)
    }

    function xu(ss) {
      return ys.createElementNS("http://www.w3.org/2000/svg", ss)
    }

    function qu(ss) {
      return ys.createElement(ss)
    }

    function ku(ss) {
      var ws = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Gs = void 0 === ws ? "svg" === ss.tag ? xu : qu : ws;
      if ("string" === typeof ss) return ys.createTextNode(ss);
      var us = Gs(ss.tag);
      return Object.keys(ss.attributes || []).forEach((function(ws) {
        us.setAttribute(ws, ss.attributes[ws])
      })), (ss.children || []).forEach((function(ss) {
        us.appendChild(ku(ss, {
          ceFn: Gs
        }))
      })), us
    }
    var Qu = {
      replace: function(ss) {
        var ws = ss[0];
        if (ws.parentNode)
          if (ss[1].forEach((function(ss) {
              ws.parentNode.insertBefore(ku(ss), ws)
            })), null === ws.getAttribute(Mw) && Yw.keepOriginalSource) {
            var Gs = ys.createComment(function(ss) {
              var ws = " ".concat(ss.outerHTML, " ");
              return "".concat(ws, "Font Awesome fontawesome.com ")
            }(ws));
            ws.parentNode.replaceChild(Gs, ws)
          } else ws.remove()
      },
      nest: function(ss) {
        var ws = ss[0],
          Gs = ss[1];
        if (~dw(ws).indexOf(Yw.replacementClass)) return Qu.replace(ss);
        var us = new RegExp("".concat(Yw.cssPrefix, "-.*"));
        if (delete Gs[0].attributes.id, Gs[0].attributes.class) {
          var ns = Gs[0].attributes.class.split(" ").reduce((function(ss, ws) {
            return ws === Yw.replacementClass || ws.match(us) ? ss.toSvg.push(ws) : ss.toNode.push(ws), ss
          }), {
            toNode: [],
            toSvg: []
          });
          Gs[0].attributes.class = ns.toSvg.join(" "), 0 === ns.toNode.length ? ws.removeAttribute("class") : ws.setAttribute("class", ns.toNode.join(" "))
        }
        var cs = Gs.map((function(ss) {
          return oG(ss)
        })).join("\n");
        ws.setAttribute(Mw, ""), ws.innerHTML = cs
      }
    };

    function Mu(ss) {
      ss()
    }

    function lu(ss, ws) {
      var Gs = "function" === typeof ws ? ws : Uu;
      if (0 === ss.length) Gs();
      else {
        var us = Mu;
        "async" === Yw.mutateApproach && (us = Ds.requestAnimationFrame || Mu), us((function() {
          var ws = !0 === Yw.autoReplaceSvg ? Qu.replace : Qu[Yw.autoReplaceSvg] || Qu.replace,
            us = Zu("mutate");
          ss.map(ws), us(), Gs()
        }))
      }
    }
    var Cu = !1;

    function mu() {
      Cu = !0
    }

    function gu() {
      Cu = !1
    }
    var ru = null;

    function Du(ss) {
      if (Fs && Yw.observeMutations) {
        var ws = ss.treeCallback,
          Gs = void 0 === ws ? Uu : ws,
          us = ss.nodeCallback,
          ns = void 0 === us ? Uu : us,
          cs = ss.pseudoElementsCallback,
          Es = void 0 === cs ? Uu : cs,
          Ks = ss.observeMutationsRoot,
          bs = void 0 === Ks ? ys : Ks;
        ru = new Fs((function(ss) {
          if (!Cu) {
            var ws = HG();
            Aw(ss).forEach((function(ss) {
              if ("childList" === ss.type && ss.addedNodes.length > 0 && !Pu(ss.addedNodes[0]) && (Yw.searchPseudoElements && Es(ss.target), Gs(ss.target)), "attributes" === ss.type && ss.target.parentNode && Yw.searchPseudoElements && Es([ss.target], !0), "attributes" === ss.type && Pu(ss.target) && ~Rw.indexOf(ss.attributeName))
                if ("class" === ss.attributeName && function(ss) {
                    var ws = ss.getAttribute ? ss.getAttribute(Cw) : null,
                      Gs = ss.getAttribute ? ss.getAttribute(mw) : null;
                    return ws && Gs
                  }(ss.target)) {
                  var us = tG(dw(ss.target)),
                    cs = us.prefix,
                    Ks = us.iconName;
                  ss.target.setAttribute(Cw, cs || ws), Ks && ss.target.setAttribute(mw, Ks)
                } else(bs = ss.target) && bs.classList && bs.classList.contains && bs.classList.contains(Yw.replacementClass) && ns(ss.target);
              var bs
            }))
          }
        })), Os && ru.observe(bs, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function yu(ss) {
      var ws, Gs, us = ss.getAttribute("data-prefix"),
        ns = ss.getAttribute("data-icon"),
        cs = void 0 !== ss.innerText ? ss.innerText.trim() : "",
        Es = tG(dw(ss));
      return Es.prefix || (Es.prefix = HG()), us && ns && (Es.prefix = us, Es.iconName = ns), Es.iconName && Es.prefix || (Es.prefix && cs.length > 0 && (Es.iconName = (ws = Es.prefix, Gs = ss.innerText, (gG[ws] || {})[Gs] || IG(Es.prefix, PG(ss.innerText)))), !Es.iconName && Yw.autoFetchSvg && ss.firstChild && ss.firstChild.nodeType === Node.TEXT_NODE && (Es.iconName = ss.firstChild.data)), Es
    }

    function Fu(ss) {
      var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Gs = yu(ss),
        us = Gs.iconName,
        ns = Gs.prefix,
        cs = Gs.rest,
        Es = function(ss) {
          return Aw(ss.attributes).reduce((function(ss, ws) {
            return "class" !== ss.name && "style" !== ss.name && (ss[ws.name] = ws.value), ss
          }), {})
        }(ss),
        Ks = aG("parseNodeAttributes", {}, ss),
        os = ws.styleParser ? function(ss) {
          var ws = ss.getAttribute("style"),
            Gs = [];
          return ws && (Gs = ws.split(";").reduce((function(ss, ws) {
            var Gs = ws.split(":"),
              us = Gs[0],
              ns = Gs.slice(1);
            return us && ns.length > 0 && (ss[us] = ns.join(":").trim()), ss
          }), {})), Gs
        }(ss) : [];
      return bs({
        iconName: us,
        prefix: ns,
        transform: Nw,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: cs,
          styles: os,
          attributes: Es
        }
      }, Ks)
    }
    var zu = JG.styles;

    function Ou(ss) {
      var ws = "nest" === Yw.autoReplaceSvg ? Fu(ss, {
        styleParser: !1
      }) : Fu(ss);
      return ~ws.extra.classes.indexOf(Sw) ? NG("generateLayersText", ss, ws) : NG("generateSvgReplacementMutation", ss, ws)
    }

    function Iu(ss) {
      var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Os) return Promise.resolve();
      var Gs = ys.documentElement.classList,
        us = function(ss) {
          return Gs.add("".concat(gw, "-").concat(ss))
        },
        ns = function(ss) {
          return Gs.remove("".concat(gw, "-").concat(ss))
        },
        cs = Yw.autoFetchSvg ? [].concat(Zs(Gw), Zs(Uw)) : Bs.concat(Object.keys(zu));
      cs.includes("fa") || cs.push("fa");
      var Es = [".".concat(Sw, ":not([").concat(Mw, "])")].concat(cs.map((function(ss) {
        return ".".concat(ss, ":not([").concat(Mw, "])")
      }))).join(", ");
      if (0 === Es.length) return Promise.resolve();
      var Ks = [];
      try {
        Ks = Aw(ss.querySelectorAll(Es))
      } catch (Us) {}
      if (!(Ks.length > 0)) return Promise.resolve();
      us("pending"), ns("complete");
      var bs = Zu("onTree"),
        os = Ks.reduce((function(ss, ws) {
          try {
            var Gs = Ou(ws);
            Gs && ss.push(Gs)
          } catch (Us) {
            yw || "MissingIcon" === Us.name && console.error(Us)
          }
          return ss
        }), []);
      return new Promise((function(ss, Gs) {
        Promise.all(os).then((function(Gs) {
          lu(Gs, (function() {
            us("active"), us("complete"), ns("pending"), "function" === typeof ws && ws(), bs(), ss()
          }))
        })).catch((function(ss) {
          bs(), Gs(ss)
        }))
      }))
    }

    function eu(ss) {
      var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Ou(ss).then((function(ss) {
        ss && lu([ss], ws)
      }))
    }
    var Bu = function(ss) {
        var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gs = ws.transform,
          us = void 0 === Gs ? Nw : Gs,
          ns = ws.symbol,
          cs = void 0 !== ns && ns,
          Es = ws.mask,
          Ks = void 0 === Es ? null : Es,
          os = ws.maskId,
          Zs = void 0 === os ? null : os,
          Us = ws.classes,
          Ps = void 0 === Us ? [] : Us,
          xs = ws.attributes,
          qs = void 0 === xs ? {} : xs,
          ks = ws.styles,
          Qs = void 0 === ks ? {} : ks;
        if (ss) {
          var Ms = ss.prefix,
            ls = ss.iconName,
            Cs = ss.icon;
          return wu(bs({
            type: "icon"
          }, ss), (function() {
            return fG("beforeDOMElementCreation", {
              iconDefinition: ss,
              params: ws
            }), Gu({
              icons: {
                main: cu(Cs),
                mask: Ks ? cu(Ks.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Ms,
              iconName: ls,
              transform: bs(bs({}, Nw), us),
              symbol: cs,
              maskId: Zs,
              extra: {
                attributes: qs,
                styles: Qs,
                classes: Ps
              }
            })
          }))
        }
      },
      Hu = {
        mixout: function() {
          return {
            icon: (ss = Bu, function(ws) {
              var Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                us = (ws || {}).icon ? ws : XG(ws || {}),
                ns = Gs.mask;
              return ns && (ns = (ns || {}).icon ? ns : XG(ns || {})), ss(us, bs(bs({}, Gs), {}, {
                mask: ns
              }))
            })
          };
          var ss
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ss) {
              return ss.treeCallback = Iu, ss.nodeCallback = eu, ss
            }
          }
        },
        provides: function(ss) {
          ss.i2svg = function(ss) {
            var ws = ss.node,
              Gs = void 0 === ws ? ys : ws,
              us = ss.callback;
            return Iu(Gs, void 0 === us ? function() {} : us)
          }, ss.generateSvgReplacementMutation = function(ss, ws) {
            var Gs = ws.iconName,
              us = ws.prefix,
              ns = ws.transform,
              cs = ws.symbol,
              Es = ws.mask,
              Ks = ws.maskId,
              bs = ws.extra;
            return new Promise((function(ws, Zs) {
              Promise.all([Ju(Gs, us), Es.iconName ? Ju(Es.iconName, Es.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Es) {
                var Zs = os(Es, 2),
                  Us = Zs[0],
                  Ps = Zs[1];
                ws([ss, Gu({
                  icons: {
                    main: Us,
                    mask: Ps
                  },
                  prefix: us,
                  iconName: Gs,
                  transform: ns,
                  symbol: cs,
                  maskId: Ks,
                  extra: bs,
                  watchable: !0
                })])
              })).catch(Zs)
            }))
          }, ss.generateAbstractIcon = function(ss) {
            var ws, Gs = ss.children,
              us = ss.attributes,
              ns = ss.main,
              cs = ss.transform,
              Es = sG(ss.styles);
            return Es.length > 0 && (us.style = Es), wG(cs) && (ws = NG("generateAbstractTransformGrouping", {
              main: ns,
              transform: cs,
              containerWidth: ns.width,
              iconWidth: ns.width
            })), Gs.push(ws || ns.icon), {
              children: Gs,
              attributes: us
            }
          }
        }
      },
      Tu = {
        mixout: function() {
          return {
            layer: function(ss) {
              var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Gs = ws.classes,
                us = void 0 === Gs ? [] : Gs;
              return wu({
                type: "layer"
              }, (function() {
                fG("beforeDOMElementCreation", {
                  assembler: ss,
                  params: ws
                });
                var Gs = [];
                return ss((function(ss) {
                  Array.isArray(ss) ? ss.map((function(ss) {
                    Gs = Gs.concat(ss.abstract)
                  })) : Gs = Gs.concat(ss.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Yw.cssPrefix, "-layers")].concat(Zs(us)).join(" ")
                  },
                  children: Gs
                }]
              }))
            }
          }
        }
      },
      hu = {
        mixout: function() {
          return {
            counter: function(ss) {
              var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Gs = ws.title,
                us = void 0 === Gs ? null : Gs,
                ns = ws.classes,
                cs = void 0 === ns ? [] : ns,
                Es = ws.attributes,
                Ks = void 0 === Es ? {} : Es,
                os = ws.styles,
                Us = void 0 === os ? {} : os;
              return wu({
                type: "counter",
                content: ss
              }, (function() {
                return fG("beforeDOMElementCreation", {
                    content: ss,
                    params: ws
                  }),
                  function(ss) {
                    var ws = ss.content,
                      Gs = ss.extra,
                      us = bs(bs({}, Gs.attributes), {}, {
                        class: Gs.classes.join(" ")
                      }),
                      ns = sG(Gs.styles);
                    ns.length > 0 && (us.style = ns);
                    var cs = [];
                    return cs.push({
                      tag: "span",
                      attributes: us,
                      children: [ws]
                    }), cs
                  }({
                    content: ss.toString(),
                    title: us,
                    extra: {
                      attributes: Ks,
                      styles: Us,
                      classes: ["".concat(Yw.cssPrefix, "-layers-counter")].concat(Zs(cs))
                    }
                  })
              }))
            }
          }
        }
      },
      Su = {
        mixout: function() {
          return {
            text: function(ss) {
              var ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Gs = ws.transform,
                us = void 0 === Gs ? Nw : Gs,
                ns = ws.classes,
                cs = void 0 === ns ? [] : ns,
                Es = ws.attributes,
                Ks = void 0 === Es ? {} : Es,
                os = ws.styles,
                Us = void 0 === os ? {} : os;
              return wu({
                type: "text",
                content: ss
              }, (function() {
                return fG("beforeDOMElementCreation", {
                  content: ss,
                  params: ws
                }), uu({
                  content: ss,
                  transform: bs(bs({}, Nw), us),
                  extra: {
                    attributes: Ks,
                    styles: Us,
                    classes: ["".concat(Yw.cssPrefix, "-layers-text")].concat(Zs(cs))
                  }
                })
              }))
            }
          }
        },
        provides: function(ss) {
          ss.generateLayersText = function(ss, ws) {
            var Gs = ws.transform,
              us = ws.extra,
              ns = null,
              cs = null;
            if (Is) {
              var Es = parseInt(getComputedStyle(ss).fontSize, 10),
                Ks = ss.getBoundingClientRect();
              ns = Ks.width / Es, cs = Ks.height / Es
            }
            return Promise.resolve([ss, uu({
              content: ss.innerHTML,
              width: ns,
              height: cs,
              transform: Gs,
              extra: us,
              watchable: !0
            })])
          }
        }
      },
      tu = new RegExp('"', "ug"),
      Ru = [1105920, 1112319],
      Wu = bs(bs(bs(bs({}, {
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
      Vu = Object.keys(Wu).reduce((function(ss, ws) {
        return ss[ws.toLowerCase()] = Wu[ws], ss
      }), {}),
      Lu = Object.keys(Vu).reduce((function(ss, ws) {
        var Gs = Vu[ws];
        return ss[ws] = Gs[900] || Zs(Object.entries(Gs))[0][1], ss
      }), {});

    function pu(ss, ws) {
      var Gs = "".concat("data-fa-pseudo-element-pending").concat(ws.replace(":", "-"));
      return new Promise((function(us, ns) {
        if (null !== ss.getAttribute(Gs)) return us();
        var cs = Aw(ss.children).filter((function(ss) {
            return ss.getAttribute(lw) === ws
          }))[0],
          Es = Ds.getComputedStyle(ss, ws),
          Ks = Es.getPropertyValue("font-family"),
          os = Ks.match(tw),
          Us = Es.getPropertyValue("font-weight"),
          Ps = Es.getPropertyValue("content");
        if (cs && !os) return ss.removeChild(cs), us();
        if (os && "none" !== Ps && "" !== Ps) {
          var xs = Es.getPropertyValue("content"),
            qs = function(ss, ws) {
              var Gs = ss.replace(/^['"]|['"]$/g, "").toLowerCase(),
                us = parseInt(ws),
                ns = isNaN(us) ? "normal" : us;
              return (Vu[Gs] || {})[ns] || Lu[Gs]
            }(Ks, Us),
            ks = function(ss) {
              return PG(Zs(ss.replace(tu, ""))[0] || "")
            }(xs),
            Qs = os[0].startsWith("FontAwesome"),
            Ms = function(ss) {
              var ws = ss.getPropertyValue("font-feature-settings").includes("ss01"),
                Gs = ss.getPropertyValue("content").replace(tu, ""),
                us = Gs.codePointAt(0),
                ns = us >= Ru[0] && us <= Ru[1],
                cs = 2 === Gs.length && Gs[0] === Gs[1];
              return ns || cs || ws
            }(Es),
            ls = IG(qs, ks),
            Cs = ls;
          if (Qs) {
            var ms = function(ss) {
              var ws = DG[ss],
                Gs = IG("fas", ss);
              return ws || (Gs ? {
                prefix: "fas",
                iconName: Gs
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(ks);
            ms.iconName && ms.prefix && (ls = ms.iconName, qs = ms.prefix)
          }
          if (!ls || Ms || cs && cs.getAttribute(Cw) === qs && cs.getAttribute(mw) === Cs) us();
          else {
            ss.setAttribute(Gs, Cs), cs && ss.removeChild(cs);
            var gs = {
                iconName: null,
                prefix: null,
                transform: Nw,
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
              rs = gs.extra;
            rs.attributes[lw] = ws, Ju(ls, qs).then((function(ns) {
              var cs = Gu(bs(bs({}, gs), {}, {
                  icons: {
                    main: ns,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: qs,
                  iconName: Cs,
                  extra: rs,
                  watchable: !0
                })),
                Es = ys.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === ws ? ss.insertBefore(Es, ss.firstChild) : ss.appendChild(Es), Es.outerHTML = cs.map((function(ss) {
                return oG(ss)
              })).join("\n"), ss.removeAttribute(Gs), us()
            })).catch(ns)
          }
        } else us()
      }))
    }

    function vu(ss) {
      return Promise.all([pu(ss, "::before"), pu(ss, "::after")])
    }

    function Yu(ss) {
      return ss.parentNode !== document.head && !~rw.indexOf(ss.tagName.toUpperCase()) && !ss.getAttribute(lw) && (!ss.parentNode || "svg" !== ss.parentNode.tagName)
    }
    var au = function(ss) {
        return !!ss && Dw.some((function(ws) {
          return ss.includes(ws)
        }))
      },
      fu = function(ss) {
        if (!ss) return [];
        var ws = new Set,
          Gs = ss.split(/,(?![^()]*\))/).map((function(ss) {
            return ss.trim()
          }));
        Gs = Gs.flatMap((function(ss) {
          return ss.includes("(") ? ss : ss.split(",").map((function(ss) {
            return ss.trim()
          }))
        }));
        var us, ns = cs(Gs);
        try {
          for (ns.s(); !(us = ns.n()).done;) {
            var Es = us.value;
            if (au(Es)) {
              var Ks = Dw.reduce((function(ss, ws) {
                return ss.replace(ws, "")
              }), Es);
              "" !== Ks && "*" !== Ks && ws.add(Ks)
            }
          }
        } catch (bs) {
          ns.e(bs)
        } finally {
          ns.f()
        }
        return ws
      };

    function Nu(ss) {
      if (Os) {
        var ws;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) ws = ss;
        else if (Yw.searchPseudoElementsFullScan) ws = ss.querySelectorAll("*");
        else {
          var Gs, us = new Set,
            ns = cs(document.styleSheets);
          try {
            for (ns.s(); !(Gs = ns.n()).done;) {
              var Es = Gs.value;
              try {
                var Ks, bs = cs(Es.cssRules);
                try {
                  for (bs.s(); !(Ks = bs.n()).done;) {
                    var os, Zs = Ks.value,
                      Us = cs(fu(Zs.selectorText));
                    try {
                      for (Us.s(); !(os = Us.n()).done;) {
                        var Ps = os.value;
                        us.add(Ps)
                      }
                    } catch (qs) {
                      Us.e(qs)
                    } finally {
                      Us.f()
                    }
                  }
                } catch (qs) {
                  bs.e(qs)
                } finally {
                  bs.f()
                }
              } catch (ks) {
                Yw.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Es.href, " (").concat(ks.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (qs) {
            ns.e(qs)
          } finally {
            ns.f()
          }
          if (!us.size) return;
          var xs = Array.from(us).join(", ");
          try {
            ws = ss.querySelectorAll(xs)
          } catch (Qs) {}
        }
        return new Promise((function(ss, Gs) {
          var us = Aw(ws).filter(Yu).map(vu),
            ns = Zu("searchPseudoElements");
          mu(), Promise.all(us).then((function() {
            ns(), gu(), ss()
          })).catch((function() {
            ns(), gu(), Gs()
          }))
        }))
      }
    }
    var Xu = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ss) {
              return ss.pseudoElementsCallback = Nu, ss
            }
          }
        },
        provides: function(ss) {
          ss.pseudoElements2svg = function(ss) {
            var ws = ss.node,
              Gs = void 0 === ws ? ys : ws;
            Yw.searchPseudoElements && Nu(Gs)
          }
        }
      },
      Au = !1,
      du = function(ss) {
        return ss.toLowerCase().split(" ").reduce((function(ss, ws) {
          var Gs = ws.toLowerCase().split("-"),
            us = Gs[0],
            ns = Gs.slice(1).join("-");
          if (us && "h" === ns) return ss.flipX = !0, ss;
          if (us && "v" === ns) return ss.flipY = !0, ss;
          if (ns = parseFloat(ns), isNaN(ns)) return ss;
          switch (us) {
            case "grow":
              ss.size = ss.size + ns;
              break;
            case "shrink":
              ss.size = ss.size - ns;
              break;
            case "left":
              ss.x = ss.x - ns;
              break;
            case "right":
              ss.x = ss.x + ns;
              break;
            case "up":
              ss.y = ss.y - ns;
              break;
            case "down":
              ss.y = ss.y + ns;
              break;
            case "rotate":
              ss.rotate = ss.rotate + ns
          }
          return ss
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      iu = {
        mixout: function() {
          return {
            parse: {
              transform: function(ss) {
                return du(ss)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ss, ws) {
              var Gs = ws.getAttribute("data-fa-transform");
              return Gs && (ss.transform = du(Gs)), ss
            }
          }
        },
        provides: function(ss) {
          ss.generateAbstractTransformGrouping = function(ss) {
            var ws = ss.main,
              Gs = ss.transform,
              us = ss.containerWidth,
              ns = ss.iconWidth,
              cs = {
                transform: "translate(".concat(us / 2, " 256)")
              },
              Es = "translate(".concat(32 * Gs.x, ", ").concat(32 * Gs.y, ") "),
              Ks = "scale(".concat(Gs.size / 16 * (Gs.flipX ? -1 : 1), ", ").concat(Gs.size / 16 * (Gs.flipY ? -1 : 1), ") "),
              os = "rotate(".concat(Gs.rotate, " 0 0)"),
              Zs = {
                outer: cs,
                inner: {
                  transform: "".concat(Es, " ").concat(Ks, " ").concat(os)
                },
                path: {
                  transform: "translate(".concat(ns / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: bs({}, Zs.outer),
              children: [{
                tag: "g",
                attributes: bs({}, Zs.inner),
                children: [{
                  tag: ws.icon.tag,
                  children: ws.icon.children,
                  attributes: bs(bs({}, ws.icon.attributes), Zs.path)
                }]
              }]
            }
          }
        }
      },
      sn = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function wn(ss) {
      var ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ss.attributes && (ss.attributes.fill || ws) && (ss.attributes.fill = "black"), ss
    }
    var Gn = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ss, ws) {
              var Gs = ws.getAttribute("data-fa-mask"),
                us = Gs ? tG(Gs.split(" ").map((function(ss) {
                  return ss.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return us.prefix || (us.prefix = HG()), ss.mask = us, ss.maskId = ws.getAttribute("data-fa-mask-id"), ss
            }
          }
        },
        provides: function(ss) {
          ss.generateAbstractMask = function(ss) {
            var ws, Gs = ss.children,
              us = ss.attributes,
              ns = ss.main,
              cs = ss.mask,
              Es = ss.maskId,
              Ks = ss.transform,
              os = ns.width,
              Zs = ns.icon,
              Us = cs.width,
              Ps = cs.icon,
              xs = function(ss) {
                var ws = ss.transform,
                  Gs = ss.containerWidth,
                  us = ss.iconWidth,
                  ns = {
                    transform: "translate(".concat(Gs / 2, " 256)")
                  },
                  cs = "translate(".concat(32 * ws.x, ", ").concat(32 * ws.y, ") "),
                  Es = "scale(".concat(ws.size / 16 * (ws.flipX ? -1 : 1), ", ").concat(ws.size / 16 * (ws.flipY ? -1 : 1), ") "),
                  Ks = "rotate(".concat(ws.rotate, " 0 0)");
                return {
                  outer: ns,
                  inner: {
                    transform: "".concat(cs, " ").concat(Es, " ").concat(Ks)
                  },
                  path: {
                    transform: "translate(".concat(us / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Ks,
                containerWidth: Us,
                iconWidth: os
              }),
              qs = {
                tag: "rect",
                attributes: bs(bs({}, sn), {}, {
                  fill: "white"
                })
              },
              ks = Zs.children ? {
                children: Zs.children.map(wn)
              } : {},
              Qs = {
                tag: "g",
                attributes: bs({}, xs.inner),
                children: [wn(bs({
                  tag: Zs.tag,
                  attributes: bs(bs({}, Zs.attributes), xs.path)
                }, ks))]
              },
              Ms = {
                tag: "g",
                attributes: bs({}, xs.outer),
                children: [Qs]
              },
              ls = "mask-".concat(Es || Xw()),
              Cs = "clip-".concat(Es || Xw()),
              ms = {
                tag: "mask",
                attributes: bs(bs({}, sn), {}, {
                  id: ls,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [qs, Ms]
              },
              gs = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Cs
                  },
                  children: (ws = Ps, "g" === ws.tag ? ws.children : [ws])
                }, ms]
              };
            return Gs.push(gs, {
              tag: "rect",
              attributes: bs({
                fill: "currentColor",
                "clip-path": "url(#".concat(Cs, ")"),
                mask: "url(#".concat(ls, ")")
              }, sn)
            }), {
              children: Gs,
              attributes: us
            }
          }
        }
      },
      un = {
        provides: function(ss) {
          var ws = !1;
          Ds.matchMedia && (ws = Ds.matchMedia("(prefers-reduced-motion: reduce)").matches), ss.missingIconAbstract = function() {
            var ss = [],
              Gs = {
                fill: "currentColor"
              },
              us = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ss.push({
              tag: "path",
              attributes: bs(bs({}, Gs), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var ns = bs(bs({}, us), {}, {
                attributeName: "opacity"
              }),
              cs = {
                tag: "circle",
                attributes: bs(bs({}, Gs), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return ws || cs.children.push({
              tag: "animate",
              attributes: bs(bs({}, us), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: bs(bs({}, ns), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ss.push(cs), ss.push({
              tag: "path",
              attributes: bs(bs({}, Gs), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: ws ? [] : [{
                tag: "animate",
                attributes: bs(bs({}, ns), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), ws || ss.push({
              tag: "path",
              attributes: bs(bs({}, Gs), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: bs(bs({}, ns), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: ss
            }
          }
        }
      };
    ! function(ss, ws) {
      var Gs = ws.mixoutsTo;
      LG = ss, pG = {}, Object.keys(vG).forEach((function(ss) {
        -1 === YG.indexOf(ss) && delete vG[ss]
      })), LG.forEach((function(ss) {
        var ws = ss.mixout ? ss.mixout() : {};
        if (Object.keys(ws).forEach((function(ss) {
            "function" === typeof ws[ss] && (Gs[ss] = ws[ss]), "object" === Ps(ws[ss]) && Object.keys(ws[ss]).forEach((function(us) {
              Gs[ss] || (Gs[ss] = {}), Gs[ss][us] = ws[ss][us]
            }))
          })), ss.hooks) {
          var us = ss.hooks();
          Object.keys(us).forEach((function(ss) {
            pG[ss] || (pG[ss] = []), pG[ss].push(us[ss])
          }))
        }
        ss.provides && ss.provides(vG)
      }))
    }([cG, Hu, Tu, hu, Su, Xu, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              mu(), Au = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Du(aG("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            ru && ru.disconnect()
          },
          watch: function(ss) {
            var ws = ss.observeMutationsRoot;
            Au ? gu() : Du(aG("mutationObserverCallbacks", {
              observeMutationsRoot: ws
            }))
          }
        }
      }
    }, iu, Gn, un, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ss, ws) {
            var Gs = ws.getAttribute("data-fa-symbol"),
              us = null !== Gs && ("" === Gs || Gs);
            return ss.symbol = us, ss
          }
        }
      }
    }], {
      mixoutsTo: iG
    });
    var nn = iG.noAuto,
      cn = iG.config,
      En = iG.library,
      Jn = iG.dom,
      Kn = iG.parse,
      jn = iG.findIconDefinition,
      bn = iG.toHtml,
      Zn = iG.icon,
      Un = iG.layer,
      Pn = iG.text,
      xn = iG.counter
  },
  9013: ss => {
    ss.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);