/*! For license information please see g2svyd.fa-renderer.44ce4d10.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  8694: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      FontAwesomeIcon: () => vs
    });
    var ks = ts(8686),
      os = ts(6835),
      Es = ts.n(os),
      Ps = ts(49);

    function Os(ss, Cs) {
      (null == Cs || Cs > ss.length) && (Cs = ss.length);
      for (var ts = 0, ks = Array(Cs); ts < Cs; ts++) ks[ts] = ss[ts];
      return ks
    }

    function zs(ss, Cs, ts) {
      return (Cs = function(ss) {
        var Cs = function(ss, Cs) {
          if ("object" != typeof ss || !ss) return ss;
          var ts = ss[Symbol.toPrimitive];
          if (void 0 !== ts) {
            var ks = ts.call(ss, Cs || "default");
            if ("object" != typeof ks) return ks;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Cs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == typeof Cs ? Cs : Cs + ""
      }(Cs)) in ss ? Object.defineProperty(ss, Cs, {
        value: ts,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Cs] = ts, ss
    }

    function hs(ss, Cs) {
      var ts = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var ks = Object.getOwnPropertySymbols(ss);
        Cs && (ks = ks.filter((function(Cs) {
          return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
        }))), ts.push.apply(ts, ks)
      }
      return ts
    }

    function ps(ss) {
      for (var Cs = 1; Cs < arguments.length; Cs++) {
        var ts = null != arguments[Cs] ? arguments[Cs] : {};
        Cs % 2 ? hs(Object(ts), !0).forEach((function(Cs) {
          zs(ss, Cs, ts[Cs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ts)) : hs(Object(ts)).forEach((function(Cs) {
          Object.defineProperty(ss, Cs, Object.getOwnPropertyDescriptor(ts, Cs))
        }))
      }
      return ss
    }

    function xs(ss, Cs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Cs) {
        var ts = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != ts) {
          var ks, os, Es, Ps, Os = [],
            zs = !0,
            hs = !1;
          try {
            if (Es = (ts = ts.call(ss)).next, 0 === Cs) {
              if (Object(ts) !== ts) return;
              zs = !1
            } else
              for (; !(zs = (ks = Es.call(ts)).done) && (Os.push(ks.value), Os.length !== Cs); zs = !0);
          } catch (ss) {
            hs = !0, os = ss
          } finally {
            try {
              if (!zs && null != ts.return && (Ps = ts.return(), Object(Ps) !== Ps)) return
            } finally {
              if (hs) throw os
            }
          }
          return Os
        }
      }(ss, Cs) || fs(ss, Cs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ds(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Os(ss)
      }(ss) || function(ss) {
        if ("undefined" != typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || fs(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qs(ss) {
      return qs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, qs(ss)
    }

    function fs(ss, Cs) {
      if (ss) {
        if ("string" == typeof ss) return Os(ss, Cs);
        var ts = {}.toString.call(ss).slice(8, -1);
        return "Object" === ts && ss.constructor && (ts = ss.constructor.name), "Map" === ts || "Set" === ts ? Array.from(ss) : "Arguments" === ts || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ts) ? Os(ss, Cs) : void 0
      }
    }
    var Hs;
    try {
      var Ts = ts(8702);
      Hs = Ts.version
    } catch (Vs) {
      Hs = "undefined" !== typeof process && {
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
      var Cs = ss.beat,
        ts = ss.fade,
        ks = ss.beatFade,
        os = ss.bounce,
        Es = ss.shake,
        Ps = ss.flash,
        Os = ss.spin,
        hs = ss.spinPulse,
        ps = ss.spinReverse,
        Ds = ss.pulse,
        qs = ss.fixedWidth,
        fs = ss.inverse,
        Ts = ss.border,
        Ms = ss.listItem,
        ws = ss.flip,
        Xs = ss.size,
        As = ss.rotation,
        Ss = ss.pull,
        us = ss.swapOpacity,
        ns = ss.rotateBy,
        vs = ss.widthAuto,
        ls = function(ss, Cs) {
          for (var ts = xs(ss.split("-"), 2), ks = ts[0], os = ts[1], Es = xs(Cs.split("-"), 2), Ps = Es[0], Os = Es[1], zs = ks.split("."), hs = Ps.split("."), ps = 0; ps < Math.max(zs.length, hs.length); ps++) {
            var Ds = zs[ps] || "0",
              qs = hs[ps] || "0",
              fs = parseInt(Ds, 10),
              Hs = parseInt(qs, 10);
            if (fs !== Hs) return fs > Hs
          }
          for (var Ts = 0; Ts < Math.max(zs.length, hs.length); Ts++) {
            var Ms = zs[Ts] || "0",
              ws = hs[Ts] || "0";
            if (Ms !== ws && Ms.length !== ws.length) return Ms.length < ws.length
          }
          return !(os && !Os)
        }(Hs, "7.0.0"),
        Vs = zs(zs(zs(zs(zs(zs({
          "fa-beat": Cs,
          "fa-fade": ts,
          "fa-beat-fade": ks,
          "fa-bounce": os,
          "fa-shake": Es,
          "fa-flash": Ps,
          "fa-spin": Os,
          "fa-spin-reverse": ps,
          "fa-spin-pulse": hs,
          "fa-pulse": Ds,
          "fa-fw": qs,
          "fa-inverse": fs,
          "fa-border": Ts,
          "fa-li": Ms,
          "fa-flip": !0 === ws,
          "fa-flip-horizontal": "horizontal" === ws || "both" === ws,
          "fa-flip-vertical": "vertical" === ws || "both" === ws
        }, "fa-".concat(Xs), "undefined" !== typeof Xs && null !== Xs), "fa-rotate-".concat(As), "undefined" !== typeof As && null !== As && 0 !== As), "fa-pull-".concat(Ss), "undefined" !== typeof Ss && null !== Ss), "fa-swap-opacity", us), "fa-rotate-by", ls && ns), "fa-width-auto", ls && vs);
      return Object.keys(Vs).map((function(ss) {
        return Vs[ss] ? ss : null
      })).filter((function(ss) {
        return ss
      }))
    }

    function ws(ss) {
      return Cs = ss, (Cs -= 0) === Cs ? ss : (ss = ss.replace(/[\-_\s]+(.)?/g, (function(ss, Cs) {
        return Cs ? Cs.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ss.substr(1);
      var Cs
    }
    var Xs = ["style"];
    var As = !1;
    try {
      As = !0
    } catch (Vs) {}

    function Ss(ss) {
      return ss && "object" === qs(ss) && ss.prefix && ss.iconName && ss.icon ? ss : ks.parse.icon ? ks.parse.icon(ss) : null === ss ? null : ss && "object" === qs(ss) && ss.prefix && ss.iconName ? ss : Array.isArray(ss) && 2 === ss.length ? {
        prefix: ss[0],
        iconName: ss[1]
      } : "string" === typeof ss ? {
        prefix: "fas",
        iconName: ss
      } : void 0
    }

    function us(ss, Cs) {
      return Array.isArray(Cs) && Cs.length > 0 || !Array.isArray(Cs) && Cs ? zs({}, ss, Cs) : {}
    }
    var ns = {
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
      vs = Ps.forwardRef((function(ss, Cs) {
        var ts = ps(ps({}, ns), ss),
          os = ts.icon,
          Es = ts.mask,
          Ps = ts.symbol,
          Os = ts.className,
          zs = ts.title,
          hs = ts.titleId,
          xs = ts.maskId,
          qs = Ss(os),
          fs = us("classes", [].concat(Ds(Ms(ts)), Ds((Os || "").split(" ")))),
          Hs = us("transform", "string" === typeof ts.transform ? ks.parse.transform(ts.transform) : ts.transform),
          Ts = us("mask", Ss(Es)),
          ws = (0, ks.icon)(qs, ps(ps(ps(ps({}, fs), Hs), Ts), {}, {
            symbol: Ps,
            title: zs,
            titleId: hs,
            maskId: xs
          }));
        if (!ws) return function() {
          var ss;
          !As && console && "function" === typeof console.error && (ss = console).error.apply(ss, arguments)
        }("Could not find icon", qs), null;
        var Xs = ws.abstract,
          vs = {
            ref: Cs
          };
        return Object.keys(ts).forEach((function(ss) {
          ns.hasOwnProperty(ss) || (vs[ss] = ts[ss])
        })), ls(Xs[0], vs)
      }));
    vs.displayName = "FontAwesomeIcon", vs.propTypes = {
      beat: Es().bool,
      border: Es().bool,
      beatFade: Es().bool,
      bounce: Es().bool,
      className: Es().string,
      fade: Es().bool,
      flash: Es().bool,
      mask: Es().oneOfType([Es().object, Es().array, Es().string]),
      maskId: Es().string,
      fixedWidth: Es().bool,
      inverse: Es().bool,
      flip: Es().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Es().oneOfType([Es().object, Es().array, Es().string]),
      listItem: Es().bool,
      pull: Es().oneOf(["right", "left"]),
      pulse: Es().bool,
      rotation: Es().oneOf([0, 90, 180, 270]),
      rotateBy: Es().bool,
      shake: Es().bool,
      size: Es().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Es().bool,
      spinPulse: Es().bool,
      spinReverse: Es().bool,
      symbol: Es().oneOfType([Es().bool, Es().string]),
      title: Es().string,
      titleId: Es().string,
      transform: Es().oneOfType([Es().string, Es().object]),
      swapOpacity: Es().bool,
      widthAuto: Es().bool
    };
    var ls = function ss(Cs, ts) {
      var ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof ts) return ts;
      var os = (ts.children || []).map((function(ts) {
          return ss(Cs, ts)
        })),
        Es = Object.keys(ts.attributes || {}).reduce((function(ss, Cs) {
          var ks = ts.attributes[Cs];
          switch (Cs) {
            case "class":
              ss.attrs.className = ks, delete ts.attributes.class;
              break;
            case "style":
              ss.attrs.style = ks.split(";").map((function(ss) {
                return ss.trim()
              })).filter((function(ss) {
                return ss
              })).reduce((function(ss, Cs) {
                var ts, ks = Cs.indexOf(":"),
                  os = ws(Cs.slice(0, ks)),
                  Es = Cs.slice(ks + 1).trim();
                return os.startsWith("webkit") ? ss[(ts = os, ts.charAt(0).toUpperCase() + ts.slice(1))] = Es : ss[os] = Es, ss
              }), {});
              break;
            default:
              0 === Cs.indexOf("aria-") || 0 === Cs.indexOf("data-") ? ss.attrs[Cs.toLowerCase()] = ks : ss.attrs[ws(Cs)] = ks
          }
          return ss
        }), {
          attrs: {}
        }),
        Ps = ks.style,
        Os = void 0 === Ps ? {} : Ps,
        zs = function(ss, Cs) {
          if (null == ss) return {};
          var ts, ks, os = function(ss, Cs) {
            if (null == ss) return {};
            var ts = {};
            for (var ks in ss)
              if ({}.hasOwnProperty.call(ss, ks)) {
                if (-1 !== Cs.indexOf(ks)) continue;
                ts[ks] = ss[ks]
              } return ts
          }(ss, Cs);
          if (Object.getOwnPropertySymbols) {
            var Es = Object.getOwnPropertySymbols(ss);
            for (ks = 0; ks < Es.length; ks++) ts = Es[ks], -1 === Cs.indexOf(ts) && {}.propertyIsEnumerable.call(ss, ts) && (os[ts] = ss[ts])
          }
          return os
        }(ks, Xs);
      return Es.attrs.style = ps(ps({}, Es.attrs.style), Os), Cs.apply(void 0, [ts.tag, ps(ps({}, Es.attrs), zs)].concat(Ds(os)))
    }.bind(null, Ps.createElement)
  },
  6844: (ss, Cs, ts) => {
    var ks = ts(6851);

    function os() {}

    function Es() {}
    Es.resetWarningCache = os, ss.exports = function() {
      function ss(ss, Cs, ts, os, Es, Ps) {
        if (Ps !== ks) {
          var Os = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Os.name = "Invariant Violation", Os
        }
      }

      function Cs() {
        return ss
      }
      ss.isRequired = ss;
      var ts = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: Cs,
        element: ss,
        elementType: ss,
        instanceOf: Cs,
        node: ss,
        objectOf: Cs,
        oneOf: Cs,
        oneOfType: Cs,
        shape: Cs,
        exact: Cs,
        checkPropTypes: Es,
        resetWarningCache: os
      };
      return ts.PropTypes = ts, ts
    }
  },
  6835: (ss, Cs, ts) => {
    ss.exports = ts(6844)()
  },
  6851: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8686: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      (null == Cs || Cs > ss.length) && (Cs = ss.length);
      for (var ts = 0, ks = Array(Cs); ts < Cs; ts++) ks[ts] = ss[ts];
      return ks
    }

    function os(ss, Cs) {
      for (var ts = 0; ts < Cs.length; ts++) {
        var ks = Cs[ts];
        ks.enumerable = ks.enumerable || !1, ks.configurable = !0, "value" in ks && (ks.writable = !0), Object.defineProperty(ss, xs(ks.key), ks)
      }
    }

    function Es(ss, Cs) {
      var ts = "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
      if (!ts) {
        if (Array.isArray(ss) || (ts = qs(ss)) || Cs && ss && "number" == typeof ss.length) {
          ts && (ss = ts);
          var ks = 0,
            os = function() {};
          return {
            s: os,
            n: function() {
              return ks >= ss.length ? {
                done: !0
              } : {
                done: !1,
                value: ss[ks++]
              }
            },
            e: function(ss) {
              throw ss
            },
            f: os
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Es, Ps = !0,
        Os = !1;
      return {
        s: function() {
          ts = ts.call(ss)
        },
        n: function() {
          var ss = ts.next();
          return Ps = ss.done, ss
        },
        e: function(ss) {
          Os = !0, Es = ss
        },
        f: function() {
          try {
            Ps || null == ts.return || ts.return()
          } finally {
            if (Os) throw Es
          }
        }
      }
    }

    function Ps(ss, Cs, ts) {
      return (Cs = xs(Cs)) in ss ? Object.defineProperty(ss, Cs, {
        value: ts,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Cs] = ts, ss
    }

    function Os(ss, Cs) {
      var ts = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var ks = Object.getOwnPropertySymbols(ss);
        Cs && (ks = ks.filter((function(Cs) {
          return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
        }))), ts.push.apply(ts, ks)
      }
      return ts
    }

    function zs(ss) {
      for (var Cs = 1; Cs < arguments.length; Cs++) {
        var ts = null != arguments[Cs] ? arguments[Cs] : {};
        Cs % 2 ? Os(Object(ts), !0).forEach((function(Cs) {
          Ps(ss, Cs, ts[Cs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ts)) : Os(Object(ts)).forEach((function(Cs) {
          Object.defineProperty(ss, Cs, Object.getOwnPropertyDescriptor(ts, Cs))
        }))
      }
      return ss
    }

    function hs(ss, Cs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Cs) {
        var ts = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != ts) {
          var ks, os, Es, Ps, Os = [],
            zs = !0,
            hs = !1;
          try {
            if (Es = (ts = ts.call(ss)).next, 0 === Cs) {
              if (Object(ts) !== ts) return;
              zs = !1
            } else
              for (; !(zs = (ks = Es.call(ts)).done) && (Os.push(ks.value), Os.length !== Cs); zs = !0);
          } catch (ss) {
            hs = !0, os = ss
          } finally {
            try {
              if (!zs && null != ts.return && (Ps = ts.return(), Object(Ps) !== Ps)) return
            } finally {
              if (hs) throw os
            }
          }
          return Os
        }
      }(ss, Cs) || qs(ss, Cs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ps(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return ks(ss)
      }(ss) || function(ss) {
        if ("undefined" != typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || qs(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xs(ss) {
      var Cs = function(ss, Cs) {
        if ("object" != typeof ss || !ss) return ss;
        var ts = ss[Symbol.toPrimitive];
        if (void 0 !== ts) {
          var ks = ts.call(ss, Cs || "default");
          if ("object" != typeof ks) return ks;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Cs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == typeof Cs ? Cs : Cs + ""
    }

    function Ds(ss) {
      return Ds = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ds(ss)
    }

    function qs(ss, Cs) {
      if (ss) {
        if ("string" == typeof ss) return ks(ss, Cs);
        var ts = {}.toString.call(ss).slice(8, -1);
        return "Object" === ts && ss.constructor && (ts = ss.constructor.name), "Map" === ts || "Set" === ts ? Array.from(ss) : "Arguments" === ts || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ts) ? ks(ss, Cs) : void 0
      }
    }
    ts.r(Cs), ts.d(Cs, {
      api: () => jt,
      config: () => Po,
      counter: () => Ho,
      dom: () => zo,
      findIconDefinition: () => po,
      icon: () => Do,
      layer: () => qo,
      library: () => Oo,
      noAuto: () => Eo,
      parse: () => ho,
      text: () => fo,
      toHtml: () => xo
    });
    var fs = function() {},
      Hs = {},
      Ts = {},
      Ms = null,
      ws = {
        mark: fs,
        measure: fs
      };
    try {
      "undefined" !== typeof window && (Hs = window), "undefined" !== typeof document && (Ts = document), "undefined" !== typeof MutationObserver && (Ms = MutationObserver), "undefined" !== typeof performance && (ws = performance)
    } catch (Zs) {}
    var Xs, As, Ss = (Hs.navigator || {}).userAgent,
      us = void 0 === Ss ? "" : Ss,
      ns = Hs,
      vs = Ts,
      ls = Ms,
      Vs = ws,
      Gs = (ns.document, !!vs.documentElement && !!vs.head && "function" === typeof vs.addEventListener && "function" === typeof vs.createElement),
      as = ~us.indexOf("MSIE") || ~us.indexOf("Trident/"),
      Fs = {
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
      bs = "classic",
      cs = "duotone",
      Ks = "sharp",
      Rs = "sharp-duotone",
      Ls = "chisel",
      gs = "etch",
      Us = "graphite",
      ys = "jelly",
      Ws = "jelly-duo",
      is = "jelly-fill",
      rs = "notdog",
      Zs = "notdog-duo",
      Qs = "slab",
      Is = "slab-press",
      Ys = "thumbprint",
      ds = "utility",
      es = "utility-duo",
      Ns = "utility-fill",
      ms = "whiteboard",
      sC = [bs, cs, Ks, Rs, Ls, gs, Us, ys, Ws, is, rs, Zs, Qs, Is, Ys, ds, es, Ns, ms],
      CC = (Ps(Ps(Ps(Ps(Ps(Ps(Ps(Ps(Ps(Ps(Xs = {}, bs, "Classic"), cs, "Duotone"), Ks, "Sharp"), Rs, "Sharp Duotone"), Ls, "Chisel"), gs, "Etch"), Us, "Graphite"), ys, "Jelly"), Ws, "Jelly Duo"), is, "Jelly Fill"), Ps(Ps(Ps(Ps(Ps(Ps(Ps(Ps(Ps(Xs, rs, "Notdog"), Zs, "Notdog Duo"), Qs, "Slab"), Is, "Slab Press"), Ys, "Thumbprint"), ds, "Utility"), es, "Utility Duo"), Ns, "Utility Fill"), ms, "Whiteboard"), new Map([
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
      tC = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      kC = {
        fak: "kit",
        "fa-kit": "kit"
      },
      oC = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      EC = (Ps(Ps({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      PC = {
        "kit-duotone": "fakd"
      },
      OC = "duotone-group",
      zC = "swap-opacity",
      hC = "primary",
      pC = "secondary",
      xC = (Ps(Ps(Ps(Ps(Ps(Ps(Ps(Ps(Ps(Ps(As = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Ps(Ps(Ps(Ps(Ps(Ps(Ps(Ps(Ps(As, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Ps(Ps({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      DC = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      qC = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      fC = qC.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      HC = [].concat(ps(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", OC, zC, hC, pC]).concat(qC.map((function(ss) {
        return "".concat(ss, "x")
      }))).concat(fC.map((function(ss) {
        return "w-".concat(ss)
      }))),
      TC = "___FONT_AWESOME___",
      MC = "svg-inline--fa",
      wC = "data-fa-i2svg",
      XC = "data-fa-pseudo-element",
      AC = "data-prefix",
      SC = "data-icon",
      uC = "fontawesome-i2svg",
      nC = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      vC = ["::before", "::after", ":before", ":after"],
      lC = function() {
        try {
          return !0
        } catch (ss) {
          return !1
        }
      }();

    function VC(ss) {
      return new Proxy(ss, {
        get: function(ss, Cs) {
          return Cs in ss ? ss[Cs] : ss[bs]
        }
      })
    }
    var GC = zs({}, Fs);
    GC[bs] = zs(zs(zs(zs({}, {
      "fa-duotone": "duotone"
    }), Fs[bs]), kC), oC);
    var aC = VC(GC),
      FC = zs({}, {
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
    FC[bs] = zs(zs(zs(zs({}, {
      duotone: "fad"
    }), FC[bs]), EC), PC);
    var BC = VC(FC),
      bC = zs({}, xC);
    bC[bs] = zs(zs({}, bC[bs]), {
      fak: "fa-kit"
    });
    var cC = VC(bC),
      KC = zs({}, {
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
    KC[bs] = zs(zs({}, KC[bs]), {
      "fa-kit": "fak"
    });
    VC(KC);
    var RC = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      LC = "fa-layers-text",
      gC = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      UC = (VC(zs({}, {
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
      yC = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      WC = [].concat(ps(["kit"]), ps(HC)),
      iC = ns.FontAwesomeConfig || {};
    if (vs && "function" === typeof vs.querySelector) {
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
        var Cs = hs(ss, 2),
          ts = Cs[0],
          ks = Cs[1],
          os = function(ss) {
            return "" === ss || "false" !== ss && ("true" === ss || ss)
          }(function(ss) {
            var Cs = vs.querySelector("script[" + ss + "]");
            if (Cs) return Cs.getAttribute(ss)
          }(ts));
        void 0 !== os && null !== os && (iC[ks] = os)
      }))
    }
    var rC = {
      styleDefault: "solid",
      familyDefault: bs,
      cssPrefix: "fa",
      replacementClass: MC,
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
    iC.familyPrefix && (iC.cssPrefix = iC.familyPrefix);
    var ZC = zs(zs({}, rC), iC);
    ZC.autoReplaceSvg || (ZC.observeMutations = !1);
    var QC = {};
    Object.keys(rC).forEach((function(ss) {
      Object.defineProperty(QC, ss, {
        enumerable: !0,
        set: function(Cs) {
          ZC[ss] = Cs, JC.forEach((function(ss) {
            return ss(QC)
          }))
        },
        get: function() {
          return ZC[ss]
        }
      })
    })), Object.defineProperty(QC, "familyPrefix", {
      enumerable: !0,
      set: function(ss) {
        ZC.cssPrefix = ss, JC.forEach((function(ss) {
          return ss(QC)
        }))
      },
      get: function() {
        return ZC.cssPrefix
      }
    }), ns.FontAwesomeConfig = QC;
    var JC = [];
    var IC = 16,
      YC = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function dC() {
      for (var ss = 12, Cs = ""; ss-- > 0;) Cs += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Cs
    }

    function eC(ss) {
      for (var Cs = [], ts = (ss || []).length >>> 0; ts--;) Cs[ts] = ss[ts];
      return Cs
    }

    function NC(ss) {
      return ss.classList ? eC(ss.classList) : (ss.getAttribute("class") || "").split(" ").filter((function(ss) {
        return ss
      }))
    }

    function mC(ss) {
      return "".concat(ss).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function jC(ss) {
      return Object.keys(ss || {}).reduce((function(Cs, ts) {
        return Cs + "".concat(ts, ": ").concat(ss[ts].trim(), ";")
      }), "")
    }

    function st(ss) {
      return ss.size !== YC.size || ss.x !== YC.x || ss.y !== YC.y || ss.rotate !== YC.rotate || ss.flipX || ss.flipY
    }

    function Ct() {
      var ss = "fa",
        Cs = MC,
        ts = QC.cssPrefix,
        ks = QC.replacementClass,
        os = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (ts !== ss || ks !== Cs) {
        var Es = new RegExp("\\.".concat(ss, "\\-"), "g"),
          Ps = new RegExp("\\--".concat(ss, "\\-"), "g"),
          Os = new RegExp("\\.".concat(Cs), "g");
        os = os.replace(Es, ".".concat(ts, "-")).replace(Ps, "--".concat(ts, "-")).replace(Os, ".".concat(ks))
      }
      return os
    }
    var tt = !1;

    function kt() {
      QC.autoAddCss && !tt && (! function(ss) {
        if (ss && Gs) {
          var Cs = vs.createElement("style");
          Cs.setAttribute("type", "text/css"), Cs.innerHTML = ss;
          for (var ts = vs.head.childNodes, ks = null, os = ts.length - 1; os > -1; os--) {
            var Es = ts[os],
              Ps = (Es.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Ps) > -1 && (ks = Es)
          }
          vs.head.insertBefore(Cs, ks)
        }
      }(Ct()), tt = !0)
    }
    var ot = {
        mixout: function() {
          return {
            dom: {
              css: Ct,
              insertCss: kt
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              kt()
            },
            beforeI2svg: function() {
              kt()
            }
          }
        }
      },
      Et = ns || {};
    Et[TC] || (Et[TC] = {}), Et[TC].styles || (Et[TC].styles = {}), Et[TC].hooks || (Et[TC].hooks = {}), Et[TC].shims || (Et[TC].shims = []);
    var Pt = Et[TC],
      Ot = [],
      zt = function() {
        vs.removeEventListener("DOMContentLoaded", zt), ht = 1, Ot.map((function(ss) {
          return ss()
        }))
      },
      ht = !1;

    function pt(ss) {
      var Cs = ss.tag,
        ts = ss.attributes,
        ks = void 0 === ts ? {} : ts,
        os = ss.children,
        Es = void 0 === os ? [] : os;
      return "string" === typeof ss ? mC(ss) : "<".concat(Cs, " ").concat(function(ss) {
        return Object.keys(ss || {}).reduce((function(Cs, ts) {
          return Cs + "".concat(ts, '="').concat(mC(ss[ts]), '" ')
        }), "").trim()
      }(ks), ">").concat(Es.map(pt).join(""), "</").concat(Cs, ">")
    }

    function xt(ss, Cs, ts) {
      if (ss && ss[Cs] && ss[Cs][ts]) return {
        prefix: Cs,
        iconName: ts,
        icon: ss[Cs][ts]
      }
    }
    Gs && ((ht = (vs.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(vs.readyState)) || vs.addEventListener("DOMContentLoaded", zt));
    var Dt = function(ss, Cs, ts, ks) {
      var os, Es, Ps, Os = Object.keys(ss),
        zs = Os.length,
        hs = void 0 !== ks ? function(ss, Cs) {
          return function(ts, ks, os, Es) {
            return ss.call(Cs, ts, ks, os, Es)
          }
        }(Cs, ks) : Cs;
      for (void 0 === ts ? (os = 1, Ps = ss[Os[0]]) : (os = 0, Ps = ts); os < zs; os++) Ps = hs(Ps, ss[Es = Os[os]], Es, ss);
      return Ps
    };

    function qt(ss) {
      return 1 !== ps(ss).length ? null : ss.codePointAt(0).toString(16)
    }

    function ft(ss) {
      return Object.keys(ss).reduce((function(Cs, ts) {
        var ks = ss[ts];
        return !!ks.icon ? Cs[ks.iconName] = ks.icon : Cs[ts] = ks, Cs
      }), {})
    }

    function Ht(ss, Cs) {
      var ts = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        ks = void 0 !== ts && ts,
        os = ft(Cs);
      "function" !== typeof Pt.hooks.addPack || ks ? Pt.styles[ss] = zs(zs({}, Pt.styles[ss] || {}), os) : Pt.hooks.addPack(ss, ft(Cs)), "fas" === ss && Ht("fa", Cs)
    }
    var Tt = Pt.styles,
      Mt = Pt.shims,
      wt = Object.keys(cC),
      Xt = wt.reduce((function(ss, Cs) {
        return ss[Cs] = Object.keys(cC[Cs]), ss
      }), {}),
      At = null,
      St = {},
      ut = {},
      nt = {},
      vt = {},
      lt = {};

    function Vt(ss, Cs) {
      var ts, ks = Cs.split("-"),
        os = ks[0],
        Es = ks.slice(1).join("-");
      return os !== ss || "" === Es || (ts = Es, ~WC.indexOf(ts)) ? null : Es
    }
    var Gt, Ft = function() {
      var ss = function(ss) {
        return Dt(Tt, (function(Cs, ts, ks) {
          return Cs[ks] = Dt(ts, ss, {}), Cs
        }), {})
      };
      St = ss((function(ss, Cs, ts) {
        (Cs[3] && (ss[Cs[3]] = ts), Cs[2]) && Cs[2].filter((function(ss) {
          return "number" === typeof ss
        })).forEach((function(Cs) {
          ss[Cs.toString(16)] = ts
        }));
        return ss
      })), ut = ss((function(ss, Cs, ts) {
        (ss[ts] = ts, Cs[2]) && Cs[2].filter((function(ss) {
          return "string" === typeof ss
        })).forEach((function(Cs) {
          ss[Cs] = ts
        }));
        return ss
      })), lt = ss((function(ss, Cs, ts) {
        var ks = Cs[2];
        return ss[ts] = ts, ks.forEach((function(Cs) {
          ss[Cs] = ts
        })), ss
      }));
      var Cs = "far" in Tt || QC.autoFetchSvg,
        ts = Dt(Mt, (function(ss, ts) {
          var ks = ts[0],
            os = ts[1],
            Es = ts[2];
          return "far" !== os || Cs || (os = "fas"), "string" === typeof ks && (ss.names[ks] = {
            prefix: os,
            iconName: Es
          }), "number" === typeof ks && (ss.unicodes[ks.toString(16)] = {
            prefix: os,
            iconName: Es
          }), ss
        }), {
          names: {},
          unicodes: {}
        });
      nt = ts.names, vt = ts.unicodes, At = Rt(QC.styleDefault, {
        family: QC.familyDefault
      })
    };

    function Bt(ss, Cs) {
      return (St[ss] || {})[Cs]
    }

    function bt(ss, Cs) {
      return (lt[ss] || {})[Cs]
    }

    function ct(ss) {
      return nt[ss] || {
        prefix: null,
        iconName: null
      }
    }

    function Kt() {
      return At
    }
    Gt = function(ss) {
      At = Rt(ss.styleDefault, {
        family: QC.familyDefault
      })
    }, JC.push(Gt), Ft();

    function Rt(ss) {
      var Cs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        ts = void 0 === Cs ? bs : Cs,
        ks = aC[ts][ss];
      if (ts === cs && !ss) return "fad";
      var os = BC[ts][ss] || BC[ts][ks],
        Es = ss in Pt.styles ? ss : null;
      return os || Es || null
    }

    function Lt(ss) {
      return ss.sort().filter((function(ss, Cs, ts) {
        return ts.indexOf(ss) === Cs
      }))
    }
    var gt = DC.concat(tC);

    function Ut(ss) {
      var Cs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        ts = void 0 !== Cs && Cs,
        ks = null,
        os = Lt(ss.filter((function(ss) {
          return gt.includes(ss)
        }))),
        Es = Lt(ss.filter((function(ss) {
          return !gt.includes(ss)
        }))),
        Ps = hs(os.filter((function(ss) {
          return ks = ss, !Bs.includes(ss)
        })), 1)[0],
        Os = void 0 === Ps ? null : Ps,
        ps = function(ss) {
          var Cs = bs,
            ts = wt.reduce((function(ss, Cs) {
              return ss[Cs] = "".concat(QC.cssPrefix, "-").concat(Cs), ss
            }), {});
          return sC.forEach((function(ks) {
            (ss.includes(ts[ks]) || ss.some((function(ss) {
              return Xt[ks].includes(ss)
            }))) && (Cs = ks)
          })), Cs
        }(os),
        xs = zs(zs({}, function(ss) {
          var Cs = [],
            ts = null;
          return ss.forEach((function(ss) {
            var ks = Vt(QC.cssPrefix, ss);
            ks ? ts = ks : ss && Cs.push(ss)
          })), {
            iconName: ts,
            rest: Cs
          }
        }(Es)), {}, {
          prefix: Rt(Os, {
            family: ps
          })
        });
      return zs(zs(zs({}, xs), function(ss) {
        var Cs = ss.values,
          ts = ss.family,
          ks = ss.canonical,
          os = ss.givenPrefix,
          Es = void 0 === os ? "" : os,
          Ps = ss.styles,
          Os = void 0 === Ps ? {} : Ps,
          zs = ss.config,
          hs = void 0 === zs ? {} : zs,
          ps = ts === cs,
          xs = Cs.includes("fa-duotone") || Cs.includes("fad"),
          Ds = "duotone" === hs.familyDefault,
          qs = "fad" === ks.prefix || "fa-duotone" === ks.prefix;
        !ps && (xs || Ds || qs) && (ks.prefix = "fad");
        (Cs.includes("fa-brands") || Cs.includes("fab")) && (ks.prefix = "fab");
        if (!ks.prefix && yt.includes(ts)) {
          if (Object.keys(Os).find((function(ss) {
              return Wt.includes(ss)
            })) || hs.autoFetchSvg) {
            var fs = CC.get(ts).defaultShortPrefixId;
            ks.prefix = fs, ks.iconName = bt(ks.prefix, ks.iconName) || ks.iconName
          }
        }
        "fa" !== ks.prefix && "fa" !== Es || (ks.prefix = Kt() || "fas");
        return ks
      }({
        values: ss,
        family: ps,
        styles: Tt,
        config: QC,
        canonical: xs,
        givenPrefix: ks
      })), function(ss, Cs, ts) {
        var ks = ts.prefix,
          os = ts.iconName;
        if (ss || !ks || !os) return {
          prefix: ks,
          iconName: os
        };
        var Es = "fa" === Cs ? ct(os) : {},
          Ps = bt(ks, os);
        os = Es.iconName || Ps || os, "far" !== (ks = Es.prefix || ks) || Tt.far || !Tt.fas || QC.autoFetchSvg || (ks = "fas");
        return {
          prefix: ks,
          iconName: os
        }
      }(ts, ks, xs))
    }
    var yt = sC.filter((function(ss) {
        return ss !== bs || ss !== cs
      })),
      Wt = Object.keys(xC).filter((function(ss) {
        return ss !== bs
      })).map((function(ss) {
        return Object.keys(xC[ss])
      })).flat();
    var it = function() {
        return function(ss, Cs, ts) {
          return Cs && os(ss.prototype, Cs), ts && os(ss, ts), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), ss
        }((function ss() {
          ! function(ss, Cs) {
            if (!(ss instanceof Cs)) throw new TypeError("Cannot call a class as a function")
          }(this, ss), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ss = this, Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
            var os = ts.reduce(this._pullDefinitions, {});
            Object.keys(os).forEach((function(Cs) {
              ss.definitions[Cs] = zs(zs({}, ss.definitions[Cs] || {}), os[Cs]), Ht(Cs, os[Cs]);
              var ts = cC[bs][Cs];
              ts && Ht(ts, os[Cs]), Ft()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ss, Cs) {
            var ts = Cs.prefix && Cs.iconName && Cs.icon ? {
              0: Cs
            } : Cs;
            return Object.keys(ts).map((function(Cs) {
              var ks = ts[Cs],
                os = ks.prefix,
                Es = ks.iconName,
                Ps = ks.icon,
                Os = Ps[2];
              ss[os] || (ss[os] = {}), Os.length > 0 && Os.forEach((function(Cs) {
                "string" === typeof Cs && (ss[os][Cs] = Ps)
              })), ss[os][Es] = Ps
            })), ss
          }
        }])
      }(),
      rt = [],
      Zt = {},
      Qt = {},
      Jt = Object.keys(Qt);

    function It(ss, Cs) {
      for (var ts = arguments.length, ks = new Array(ts > 2 ? ts - 2 : 0), os = 2; os < ts; os++) ks[os - 2] = arguments[os];
      return (Zt[ss] || []).forEach((function(ss) {
        Cs = ss.apply(null, [Cs].concat(ks))
      })), Cs
    }

    function Yt(ss) {
      for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
      (Zt[ss] || []).forEach((function(ss) {
        ss.apply(null, ts)
      }))
    }

    function dt() {
      var ss = arguments[0],
        Cs = Array.prototype.slice.call(arguments, 1);
      return Qt[ss] ? Qt[ss].apply(null, Cs) : void 0
    }

    function et(ss) {
      "fa" === ss.prefix && (ss.prefix = "fas");
      var Cs = ss.iconName,
        ts = ss.prefix || Kt();
      if (Cs) return Cs = bt(ts, Cs) || Cs, xt(Nt.definitions, ts, Cs) || xt(Pt.styles, ts, Cs)
    }
    var Nt = new it,
      mt = {
        i2svg: function() {
          var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Gs ? (Yt("beforeI2svg", ss), dt("pseudoElements2svg", ss), dt("i2svg", ss)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ss, Cs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ts = Cs.autoReplaceSvgRoot;
          !1 === QC.autoReplaceSvg && (QC.autoReplaceSvg = !0), QC.observeMutations = !0, ss = function() {
            sk({
              autoReplaceSvgRoot: ts
            }), Yt("watch", Cs)
          }, Gs && (ht ? setTimeout(ss, 0) : Ot.push(ss))
        }
      },
      jt = {
        noAuto: function() {
          QC.autoReplaceSvg = !1, QC.observeMutations = !1, Yt("noAuto")
        },
        config: QC,
        dom: mt,
        parse: {
          icon: function(ss) {
            if (null === ss) return null;
            if ("object" === Ds(ss) && ss.prefix && ss.iconName) return {
              prefix: ss.prefix,
              iconName: bt(ss.prefix, ss.iconName) || ss.iconName
            };
            if (Array.isArray(ss) && 2 === ss.length) {
              var Cs = 0 === ss[1].indexOf("fa-") ? ss[1].slice(3) : ss[1],
                ts = Rt(ss[0]);
              return {
                prefix: ts,
                iconName: bt(ts, Cs) || Cs
              }
            }
            if ("string" === typeof ss && (ss.indexOf("".concat(QC.cssPrefix, "-")) > -1 || ss.match(RC))) {
              var ks = Ut(ss.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: ks.prefix || Kt(),
                iconName: bt(ks.prefix, ks.iconName) || ks.iconName
              }
            }
            if ("string" === typeof ss) {
              var os = Kt();
              return {
                prefix: os,
                iconName: bt(os, ss) || ss
              }
            }
          }
        },
        library: Nt,
        findIconDefinition: et,
        toHtml: pt
      },
      sk = function() {
        var ss = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Cs = void 0 === ss ? vs : ss;
        (Object.keys(Pt.styles).length > 0 || QC.autoFetchSvg) && Gs && QC.autoReplaceSvg && jt.dom.i2svg({
          node: Cs
        })
      };

    function Ck(ss, Cs) {
      return Object.defineProperty(ss, "abstract", {
        get: Cs
      }), Object.defineProperty(ss, "html", {
        get: function() {
          return ss.abstract.map((function(ss) {
            return pt(ss)
          }))
        }
      }), Object.defineProperty(ss, "node", {
        get: function() {
          if (Gs) {
            var Cs = vs.createElement("div");
            return Cs.innerHTML = ss.html, Cs.children
          }
        }
      }), ss
    }

    function tk(ss) {
      var Cs = ss.icons,
        ts = Cs.main,
        ks = Cs.mask,
        os = ss.prefix,
        Es = ss.iconName,
        Ps = ss.transform,
        Os = ss.symbol,
        hs = ss.maskId,
        ps = ss.extra,
        xs = ss.watchable,
        Ds = void 0 !== xs && xs,
        qs = ks.found ? ks : ts,
        fs = qs.width,
        Hs = qs.height,
        Ts = [QC.replacementClass, Es ? "".concat(QC.cssPrefix, "-").concat(Es) : ""].filter((function(ss) {
          return -1 === ps.classes.indexOf(ss)
        })).filter((function(ss) {
          return "" !== ss || !!ss
        })).concat(ps.classes).join(" "),
        Ms = {
          children: [],
          attributes: zs(zs({}, ps.attributes), {}, {
            "data-prefix": os,
            "data-icon": Es,
            class: Ts,
            role: ps.attributes.role || "img",
            viewBox: "0 0 ".concat(fs, " ").concat(Hs)
          })
        };
      (function(ss) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Cs) {
          return Cs in ss
        }))
      })(ps.attributes) || ps.attributes["aria-hidden"] || (Ms.attributes["aria-hidden"] = "true"), Ds && (Ms.attributes[wC] = "");
      var ws = zs(zs({}, Ms), {}, {
          prefix: os,
          iconName: Es,
          main: ts,
          mask: ks,
          maskId: hs,
          transform: Ps,
          symbol: Os,
          styles: zs({}, ps.styles)
        }),
        Xs = ks.found && ts.found ? dt("generateAbstractMask", ws) || {
          children: [],
          attributes: {}
        } : dt("generateAbstractIcon", ws) || {
          children: [],
          attributes: {}
        },
        As = Xs.children,
        Ss = Xs.attributes;
      return ws.children = As, ws.attributes = Ss, Os ? function(ss) {
        var Cs = ss.prefix,
          ts = ss.iconName,
          ks = ss.children,
          os = ss.attributes,
          Es = ss.symbol,
          Ps = !0 === Es ? "".concat(Cs, "-").concat(QC.cssPrefix, "-").concat(ts) : Es;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: zs(zs({}, os), {}, {
              id: Ps
            }),
            children: ks
          }]
        }]
      }(ws) : function(ss) {
        var Cs = ss.children,
          ts = ss.main,
          ks = ss.mask,
          os = ss.attributes,
          Es = ss.styles,
          Ps = ss.transform;
        if (st(Ps) && ts.found && !ks.found) {
          var Os = {
            x: ts.width / ts.height / 2,
            y: .5
          };
          os.style = jC(zs(zs({}, Es), {}, {
            "transform-origin": "".concat(Os.x + Ps.x / 16, "em ").concat(Os.y + Ps.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: os,
          children: Cs
        }]
      }(ws)
    }

    function kk(ss) {
      var Cs = ss.content,
        ts = ss.width,
        ks = ss.height,
        os = ss.transform,
        Es = ss.extra,
        Ps = ss.watchable,
        Os = void 0 !== Ps && Ps,
        hs = zs(zs({}, Es.attributes), {}, {
          class: Es.classes.join(" ")
        });
      Os && (hs[wC] = "");
      var ps = zs({}, Es.styles);
      st(os) && (ps.transform = function(ss) {
        var Cs = ss.transform,
          ts = ss.width,
          ks = void 0 === ts ? 16 : ts,
          os = ss.height,
          Es = void 0 === os ? 16 : os,
          Ps = ss.startCentered,
          Os = void 0 !== Ps && Ps,
          zs = "";
        return zs += Os && as ? "translate(".concat(Cs.x / IC - ks / 2, "em, ").concat(Cs.y / IC - Es / 2, "em) ") : Os ? "translate(calc(-50% + ".concat(Cs.x / IC, "em), calc(-50% + ").concat(Cs.y / IC, "em)) ") : "translate(".concat(Cs.x / IC, "em, ").concat(Cs.y / IC, "em) "), zs += "scale(".concat(Cs.size / IC * (Cs.flipX ? -1 : 1), ", ").concat(Cs.size / IC * (Cs.flipY ? -1 : 1), ") "), zs + "rotate(".concat(Cs.rotate, "deg) ")
      }({
        transform: os,
        startCentered: !0,
        width: ts,
        height: ks
      }), ps["-webkit-transform"] = ps.transform);
      var xs = jC(ps);
      xs.length > 0 && (hs.style = xs);
      var Ds = [];
      return Ds.push({
        tag: "span",
        attributes: hs,
        children: [Cs]
      }), Ds
    }
    var Ek = Pt.styles;

    function Pk(ss) {
      var Cs = ss[0],
        ts = ss[1],
        ks = hs(ss.slice(4), 1)[0];
      return {
        found: !0,
        width: Cs,
        height: ts,
        icon: Array.isArray(ks) ? {
          tag: "g",
          attributes: {
            class: "".concat(QC.cssPrefix, "-").concat(yC.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(QC.cssPrefix, "-").concat(yC.SECONDARY),
              fill: "currentColor",
              d: ks[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(QC.cssPrefix, "-").concat(yC.PRIMARY),
              fill: "currentColor",
              d: ks[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: ks
          }
        }
      }
    }
    var Ok = {
      found: !1,
      width: 512,
      height: 512
    };

    function zk(ss, Cs) {
      var ts = Cs;
      return "fa" === Cs && null !== QC.styleDefault && (Cs = Kt()), new Promise((function(ks, os) {
        if ("fa" === ts) {
          var Es = ct(ss) || {};
          ss = Es.iconName || ss, Cs = Es.prefix || Cs
        }
        if (ss && Cs && Ek[Cs] && Ek[Cs][ss]) return ks(Pk(Ek[Cs][ss]));
        ! function(ss, Cs) {
          lC || QC.showMissingIcons || !ss || console.error('Icon with name "'.concat(ss, '" and prefix "').concat(Cs, '" is missing.'))
        }(ss, Cs), ks(zs(zs({}, Ok), {}, {
          icon: QC.showMissingIcons && ss && dt("missingIconAbstract") || {}
        }))
      }))
    }
    var hk = function() {},
      pk = QC.measurePerformance && Vs && Vs.mark && Vs.measure ? Vs : {
        mark: hk,
        measure: hk
      },
      xk = 'FA "7.2.0"',
      Dk = function(ss) {
        pk.mark("".concat(xk, " ").concat(ss, " ends")), pk.measure("".concat(xk, " ").concat(ss), "".concat(xk, " ").concat(ss, " begins"), "".concat(xk, " ").concat(ss, " ends"))
      },
      qk = function(ss) {
        return pk.mark("".concat(xk, " ").concat(ss, " begins")),
          function() {
            return Dk(ss)
          }
      },
      fk = function() {};

    function Hk(ss) {
      return "string" === typeof(ss.getAttribute ? ss.getAttribute(wC) : null)
    }

    function Tk(ss) {
      return vs.createElementNS("http://www.w3.org/2000/svg", ss)
    }

    function Mk(ss) {
      return vs.createElement(ss)
    }

    function wk(ss) {
      var Cs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        ts = void 0 === Cs ? "svg" === ss.tag ? Tk : Mk : Cs;
      if ("string" === typeof ss) return vs.createTextNode(ss);
      var ks = ts(ss.tag);
      return Object.keys(ss.attributes || []).forEach((function(Cs) {
        ks.setAttribute(Cs, ss.attributes[Cs])
      })), (ss.children || []).forEach((function(ss) {
        ks.appendChild(wk(ss, {
          ceFn: ts
        }))
      })), ks
    }
    var Xk = {
      replace: function(ss) {
        var Cs = ss[0];
        if (Cs.parentNode)
          if (ss[1].forEach((function(ss) {
              Cs.parentNode.insertBefore(wk(ss), Cs)
            })), null === Cs.getAttribute(wC) && QC.keepOriginalSource) {
            var ts = vs.createComment(function(ss) {
              var Cs = " ".concat(ss.outerHTML, " ");
              return "".concat(Cs, "Font Awesome fontawesome.com ")
            }(Cs));
            Cs.parentNode.replaceChild(ts, Cs)
          } else Cs.remove()
      },
      nest: function(ss) {
        var Cs = ss[0],
          ts = ss[1];
        if (~NC(Cs).indexOf(QC.replacementClass)) return Xk.replace(ss);
        var ks = new RegExp("".concat(QC.cssPrefix, "-.*"));
        if (delete ts[0].attributes.id, ts[0].attributes.class) {
          var os = ts[0].attributes.class.split(" ").reduce((function(ss, Cs) {
            return Cs === QC.replacementClass || Cs.match(ks) ? ss.toSvg.push(Cs) : ss.toNode.push(Cs), ss
          }), {
            toNode: [],
            toSvg: []
          });
          ts[0].attributes.class = os.toSvg.join(" "), 0 === os.toNode.length ? Cs.removeAttribute("class") : Cs.setAttribute("class", os.toNode.join(" "))
        }
        var Es = ts.map((function(ss) {
          return pt(ss)
        })).join("\n");
        Cs.setAttribute(wC, ""), Cs.innerHTML = Es
      }
    };

    function Ak(ss) {
      ss()
    }

    function Sk(ss, Cs) {
      var ts = "function" === typeof Cs ? Cs : fk;
      if (0 === ss.length) ts();
      else {
        var ks = Ak;
        "async" === QC.mutateApproach && (ks = ns.requestAnimationFrame || Ak), ks((function() {
          var Cs = !0 === QC.autoReplaceSvg ? Xk.replace : Xk[QC.autoReplaceSvg] || Xk.replace,
            ks = qk("mutate");
          ss.map(Cs), ks(), ts()
        }))
      }
    }
    var uk = !1;

    function nk() {
      uk = !0
    }

    function vk() {
      uk = !1
    }
    var lk = null;

    function Vk(ss) {
      if (ls && QC.observeMutations) {
        var Cs = ss.treeCallback,
          ts = void 0 === Cs ? fk : Cs,
          ks = ss.nodeCallback,
          os = void 0 === ks ? fk : ks,
          Es = ss.pseudoElementsCallback,
          Ps = void 0 === Es ? fk : Es,
          Os = ss.observeMutationsRoot,
          zs = void 0 === Os ? vs : Os;
        lk = new ls((function(ss) {
          if (!uk) {
            var Cs = Kt();
            eC(ss).forEach((function(ss) {
              if ("childList" === ss.type && ss.addedNodes.length > 0 && !Hk(ss.addedNodes[0]) && (QC.searchPseudoElements && Ps(ss.target), ts(ss.target)), "attributes" === ss.type && ss.target.parentNode && QC.searchPseudoElements && Ps([ss.target], !0), "attributes" === ss.type && Hk(ss.target) && ~UC.indexOf(ss.attributeName))
                if ("class" === ss.attributeName && function(ss) {
                    var Cs = ss.getAttribute ? ss.getAttribute(AC) : null,
                      ts = ss.getAttribute ? ss.getAttribute(SC) : null;
                    return Cs && ts
                  }(ss.target)) {
                  var ks = Ut(NC(ss.target)),
                    Es = ks.prefix,
                    Os = ks.iconName;
                  ss.target.setAttribute(AC, Es || Cs), Os && ss.target.setAttribute(SC, Os)
                } else(zs = ss.target) && zs.classList && zs.classList.contains && zs.classList.contains(QC.replacementClass) && os(ss.target);
              var zs
            }))
          }
        })), Gs && lk.observe(zs, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function Gk(ss) {
      var Cs, ts, ks = ss.getAttribute("data-prefix"),
        os = ss.getAttribute("data-icon"),
        Es = void 0 !== ss.innerText ? ss.innerText.trim() : "",
        Ps = Ut(NC(ss));
      return Ps.prefix || (Ps.prefix = Kt()), ks && os && (Ps.prefix = ks, Ps.iconName = os), Ps.iconName && Ps.prefix || (Ps.prefix && Es.length > 0 && (Ps.iconName = (Cs = Ps.prefix, ts = ss.innerText, (ut[Cs] || {})[ts] || Bt(Ps.prefix, qt(ss.innerText)))), !Ps.iconName && QC.autoFetchSvg && ss.firstChild && ss.firstChild.nodeType === Node.TEXT_NODE && (Ps.iconName = ss.firstChild.data)), Ps
    }

    function ak(ss) {
      var Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        ts = Gk(ss),
        ks = ts.iconName,
        os = ts.prefix,
        Es = ts.rest,
        Ps = function(ss) {
          return eC(ss.attributes).reduce((function(ss, Cs) {
            return "class" !== ss.name && "style" !== ss.name && (ss[Cs.name] = Cs.value), ss
          }), {})
        }(ss),
        Os = It("parseNodeAttributes", {}, ss),
        hs = Cs.styleParser ? function(ss) {
          var Cs = ss.getAttribute("style"),
            ts = [];
          return Cs && (ts = Cs.split(";").reduce((function(ss, Cs) {
            var ts = Cs.split(":"),
              ks = ts[0],
              os = ts.slice(1);
            return ks && os.length > 0 && (ss[ks] = os.join(":").trim()), ss
          }), {})), ts
        }(ss) : [];
      return zs({
        iconName: ks,
        prefix: os,
        transform: YC,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Es,
          styles: hs,
          attributes: Ps
        }
      }, Os)
    }
    var Fk = Pt.styles;

    function Bk(ss) {
      var Cs = "nest" === QC.autoReplaceSvg ? ak(ss, {
        styleParser: !1
      }) : ak(ss);
      return ~Cs.extra.classes.indexOf(LC) ? dt("generateLayersText", ss, Cs) : dt("generateSvgReplacementMutation", ss, Cs)
    }

    function bk(ss) {
      var Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Gs) return Promise.resolve();
      var ts = vs.documentElement.classList,
        ks = function(ss) {
          return ts.add("".concat(uC, "-").concat(ss))
        },
        os = function(ss) {
          return ts.remove("".concat(uC, "-").concat(ss))
        },
        Es = QC.autoFetchSvg ? [].concat(ps(tC), ps(DC)) : Bs.concat(Object.keys(Fk));
      Es.includes("fa") || Es.push("fa");
      var Ps = [".".concat(LC, ":not([").concat(wC, "])")].concat(Es.map((function(ss) {
        return ".".concat(ss, ":not([").concat(wC, "])")
      }))).join(", ");
      if (0 === Ps.length) return Promise.resolve();
      var Os = [];
      try {
        Os = eC(ss.querySelectorAll(Ps))
      } catch (xs) {}
      if (!(Os.length > 0)) return Promise.resolve();
      ks("pending"), os("complete");
      var zs = qk("onTree"),
        hs = Os.reduce((function(ss, Cs) {
          try {
            var ts = Bk(Cs);
            ts && ss.push(ts)
          } catch (xs) {
            lC || "MissingIcon" === xs.name && console.error(xs)
          }
          return ss
        }), []);
      return new Promise((function(ss, ts) {
        Promise.all(hs).then((function(ts) {
          Sk(ts, (function() {
            ks("active"), ks("complete"), os("pending"), "function" === typeof Cs && Cs(), zs(), ss()
          }))
        })).catch((function(ss) {
          zs(), ts(ss)
        }))
      }))
    }

    function ck(ss) {
      var Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Bk(ss).then((function(ss) {
        ss && Sk([ss], Cs)
      }))
    }
    var Kk = function(ss) {
        var Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ts = Cs.transform,
          ks = void 0 === ts ? YC : ts,
          os = Cs.symbol,
          Es = void 0 !== os && os,
          Ps = Cs.mask,
          Os = void 0 === Ps ? null : Ps,
          hs = Cs.maskId,
          ps = void 0 === hs ? null : hs,
          xs = Cs.classes,
          Ds = void 0 === xs ? [] : xs,
          qs = Cs.attributes,
          fs = void 0 === qs ? {} : qs,
          Hs = Cs.styles,
          Ts = void 0 === Hs ? {} : Hs;
        if (ss) {
          var Ms = ss.prefix,
            ws = ss.iconName,
            Xs = ss.icon;
          return Ck(zs({
            type: "icon"
          }, ss), (function() {
            return Yt("beforeDOMElementCreation", {
              iconDefinition: ss,
              params: Cs
            }), tk({
              icons: {
                main: Pk(Xs),
                mask: Os ? Pk(Os.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Ms,
              iconName: ws,
              transform: zs(zs({}, YC), ks),
              symbol: Es,
              maskId: ps,
              extra: {
                attributes: fs,
                styles: Ts,
                classes: Ds
              }
            })
          }))
        }
      },
      Rk = {
        mixout: function() {
          return {
            icon: (ss = Kk, function(Cs) {
              var ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                ks = (Cs || {}).icon ? Cs : et(Cs || {}),
                os = ts.mask;
              return os && (os = (os || {}).icon ? os : et(os || {})), ss(ks, zs(zs({}, ts), {}, {
                mask: os
              }))
            })
          };
          var ss
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ss) {
              return ss.treeCallback = bk, ss.nodeCallback = ck, ss
            }
          }
        },
        provides: function(ss) {
          ss.i2svg = function(ss) {
            var Cs = ss.node,
              ts = void 0 === Cs ? vs : Cs,
              ks = ss.callback;
            return bk(ts, void 0 === ks ? function() {} : ks)
          }, ss.generateSvgReplacementMutation = function(ss, Cs) {
            var ts = Cs.iconName,
              ks = Cs.prefix,
              os = Cs.transform,
              Es = Cs.symbol,
              Ps = Cs.mask,
              Os = Cs.maskId,
              zs = Cs.extra;
            return new Promise((function(Cs, ps) {
              Promise.all([zk(ts, ks), Ps.iconName ? zk(Ps.iconName, Ps.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Ps) {
                var ps = hs(Ps, 2),
                  xs = ps[0],
                  Ds = ps[1];
                Cs([ss, tk({
                  icons: {
                    main: xs,
                    mask: Ds
                  },
                  prefix: ks,
                  iconName: ts,
                  transform: os,
                  symbol: Es,
                  maskId: Os,
                  extra: zs,
                  watchable: !0
                })])
              })).catch(ps)
            }))
          }, ss.generateAbstractIcon = function(ss) {
            var Cs, ts = ss.children,
              ks = ss.attributes,
              os = ss.main,
              Es = ss.transform,
              Ps = jC(ss.styles);
            return Ps.length > 0 && (ks.style = Ps), st(Es) && (Cs = dt("generateAbstractTransformGrouping", {
              main: os,
              transform: Es,
              containerWidth: os.width,
              iconWidth: os.width
            })), ts.push(Cs || os.icon), {
              children: ts,
              attributes: ks
            }
          }
        }
      },
      Lk = {
        mixout: function() {
          return {
            layer: function(ss) {
              var Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                ts = Cs.classes,
                ks = void 0 === ts ? [] : ts;
              return Ck({
                type: "layer"
              }, (function() {
                Yt("beforeDOMElementCreation", {
                  assembler: ss,
                  params: Cs
                });
                var ts = [];
                return ss((function(ss) {
                  Array.isArray(ss) ? ss.map((function(ss) {
                    ts = ts.concat(ss.abstract)
                  })) : ts = ts.concat(ss.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(QC.cssPrefix, "-layers")].concat(ps(ks)).join(" ")
                  },
                  children: ts
                }]
              }))
            }
          }
        }
      },
      gk = {
        mixout: function() {
          return {
            counter: function(ss) {
              var Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                ts = Cs.title,
                ks = void 0 === ts ? null : ts,
                os = Cs.classes,
                Es = void 0 === os ? [] : os,
                Ps = Cs.attributes,
                Os = void 0 === Ps ? {} : Ps,
                hs = Cs.styles,
                xs = void 0 === hs ? {} : hs;
              return Ck({
                type: "counter",
                content: ss
              }, (function() {
                return Yt("beforeDOMElementCreation", {
                    content: ss,
                    params: Cs
                  }),
                  function(ss) {
                    var Cs = ss.content,
                      ts = ss.extra,
                      ks = zs(zs({}, ts.attributes), {}, {
                        class: ts.classes.join(" ")
                      }),
                      os = jC(ts.styles);
                    os.length > 0 && (ks.style = os);
                    var Es = [];
                    return Es.push({
                      tag: "span",
                      attributes: ks,
                      children: [Cs]
                    }), Es
                  }({
                    content: ss.toString(),
                    title: ks,
                    extra: {
                      attributes: Os,
                      styles: xs,
                      classes: ["".concat(QC.cssPrefix, "-layers-counter")].concat(ps(Es))
                    }
                  })
              }))
            }
          }
        }
      },
      Uk = {
        mixout: function() {
          return {
            text: function(ss) {
              var Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                ts = Cs.transform,
                ks = void 0 === ts ? YC : ts,
                os = Cs.classes,
                Es = void 0 === os ? [] : os,
                Ps = Cs.attributes,
                Os = void 0 === Ps ? {} : Ps,
                hs = Cs.styles,
                xs = void 0 === hs ? {} : hs;
              return Ck({
                type: "text",
                content: ss
              }, (function() {
                return Yt("beforeDOMElementCreation", {
                  content: ss,
                  params: Cs
                }), kk({
                  content: ss,
                  transform: zs(zs({}, YC), ks),
                  extra: {
                    attributes: Os,
                    styles: xs,
                    classes: ["".concat(QC.cssPrefix, "-layers-text")].concat(ps(Es))
                  }
                })
              }))
            }
          }
        },
        provides: function(ss) {
          ss.generateLayersText = function(ss, Cs) {
            var ts = Cs.transform,
              ks = Cs.extra,
              os = null,
              Es = null;
            if (as) {
              var Ps = parseInt(getComputedStyle(ss).fontSize, 10),
                Os = ss.getBoundingClientRect();
              os = Os.width / Ps, Es = Os.height / Ps
            }
            return Promise.resolve([ss, kk({
              content: ss.innerHTML,
              width: os,
              height: Es,
              transform: ts,
              extra: ks,
              watchable: !0
            })])
          }
        }
      },
      yk = new RegExp('"', "ug"),
      Wk = [1105920, 1112319],
      ik = zs(zs(zs(zs({}, {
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
      rk = Object.keys(ik).reduce((function(ss, Cs) {
        return ss[Cs.toLowerCase()] = ik[Cs], ss
      }), {}),
      Zk = Object.keys(rk).reduce((function(ss, Cs) {
        var ts = rk[Cs];
        return ss[Cs] = ts[900] || ps(Object.entries(ts))[0][1], ss
      }), {});

    function Qk(ss, Cs) {
      var ts = "".concat("data-fa-pseudo-element-pending").concat(Cs.replace(":", "-"));
      return new Promise((function(ks, os) {
        if (null !== ss.getAttribute(ts)) return ks();
        var Es = eC(ss.children).filter((function(ss) {
            return ss.getAttribute(XC) === Cs
          }))[0],
          Ps = ns.getComputedStyle(ss, Cs),
          Os = Ps.getPropertyValue("font-family"),
          hs = Os.match(gC),
          xs = Ps.getPropertyValue("font-weight"),
          Ds = Ps.getPropertyValue("content");
        if (Es && !hs) return ss.removeChild(Es), ks();
        if (hs && "none" !== Ds && "" !== Ds) {
          var qs = Ps.getPropertyValue("content"),
            fs = function(ss, Cs) {
              var ts = ss.replace(/^['"]|['"]$/g, "").toLowerCase(),
                ks = parseInt(Cs),
                os = isNaN(ks) ? "normal" : ks;
              return (rk[ts] || {})[os] || Zk[ts]
            }(Os, xs),
            Hs = function(ss) {
              return qt(ps(ss.replace(yk, ""))[0] || "")
            }(qs),
            Ts = hs[0].startsWith("FontAwesome"),
            Ms = function(ss) {
              var Cs = ss.getPropertyValue("font-feature-settings").includes("ss01"),
                ts = ss.getPropertyValue("content").replace(yk, ""),
                ks = ts.codePointAt(0),
                os = ks >= Wk[0] && ks <= Wk[1],
                Es = 2 === ts.length && ts[0] === ts[1];
              return os || Es || Cs
            }(Ps),
            ws = Bt(fs, Hs),
            Xs = ws;
          if (Ts) {
            var As = function(ss) {
              var Cs = vt[ss],
                ts = Bt("fas", ss);
              return Cs || (ts ? {
                prefix: "fas",
                iconName: ts
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Hs);
            As.iconName && As.prefix && (ws = As.iconName, fs = As.prefix)
          }
          if (!ws || Ms || Es && Es.getAttribute(AC) === fs && Es.getAttribute(SC) === Xs) ks();
          else {
            ss.setAttribute(ts, Xs), Es && ss.removeChild(Es);
            var Ss = {
                iconName: null,
                prefix: null,
                transform: YC,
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
              us = Ss.extra;
            us.attributes[XC] = Cs, zk(ws, fs).then((function(os) {
              var Es = tk(zs(zs({}, Ss), {}, {
                  icons: {
                    main: os,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: fs,
                  iconName: Xs,
                  extra: us,
                  watchable: !0
                })),
                Ps = vs.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Cs ? ss.insertBefore(Ps, ss.firstChild) : ss.appendChild(Ps), Ps.outerHTML = Es.map((function(ss) {
                return pt(ss)
              })).join("\n"), ss.removeAttribute(ts), ks()
            })).catch(os)
          }
        } else ks()
      }))
    }

    function Jk(ss) {
      return Promise.all([Qk(ss, "::before"), Qk(ss, "::after")])
    }

    function Ik(ss) {
      return ss.parentNode !== document.head && !~nC.indexOf(ss.tagName.toUpperCase()) && !ss.getAttribute(XC) && (!ss.parentNode || "svg" !== ss.parentNode.tagName)
    }
    var Yk = function(ss) {
        return !!ss && vC.some((function(Cs) {
          return ss.includes(Cs)
        }))
      },
      dk = function(ss) {
        if (!ss) return [];
        var Cs = new Set,
          ts = ss.split(/,(?![^()]*\))/).map((function(ss) {
            return ss.trim()
          }));
        ts = ts.flatMap((function(ss) {
          return ss.includes("(") ? ss : ss.split(",").map((function(ss) {
            return ss.trim()
          }))
        }));
        var ks, os = Es(ts);
        try {
          for (os.s(); !(ks = os.n()).done;) {
            var Ps = ks.value;
            if (Yk(Ps)) {
              var Os = vC.reduce((function(ss, Cs) {
                return ss.replace(Cs, "")
              }), Ps);
              "" !== Os && "*" !== Os && Cs.add(Os)
            }
          }
        } catch (zs) {
          os.e(zs)
        } finally {
          os.f()
        }
        return Cs
      };

    function ek(ss) {
      if (Gs) {
        var Cs;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Cs = ss;
        else if (QC.searchPseudoElementsFullScan) Cs = ss.querySelectorAll("*");
        else {
          var ts, ks = new Set,
            os = Es(document.styleSheets);
          try {
            for (os.s(); !(ts = os.n()).done;) {
              var Ps = ts.value;
              try {
                var Os, zs = Es(Ps.cssRules);
                try {
                  for (zs.s(); !(Os = zs.n()).done;) {
                    var hs, ps = Os.value,
                      xs = Es(dk(ps.selectorText));
                    try {
                      for (xs.s(); !(hs = xs.n()).done;) {
                        var Ds = hs.value;
                        ks.add(Ds)
                      }
                    } catch (fs) {
                      xs.e(fs)
                    } finally {
                      xs.f()
                    }
                  }
                } catch (fs) {
                  zs.e(fs)
                } finally {
                  zs.f()
                }
              } catch (Hs) {
                QC.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Ps.href, " (").concat(Hs.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (fs) {
            os.e(fs)
          } finally {
            os.f()
          }
          if (!ks.size) return;
          var qs = Array.from(ks).join(", ");
          try {
            Cs = ss.querySelectorAll(qs)
          } catch (Ts) {}
        }
        return new Promise((function(ss, ts) {
          var ks = eC(Cs).filter(Ik).map(Jk),
            os = qk("searchPseudoElements");
          nk(), Promise.all(ks).then((function() {
            os(), vk(), ss()
          })).catch((function() {
            os(), vk(), ts()
          }))
        }))
      }
    }
    var Nk = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ss) {
              return ss.pseudoElementsCallback = ek, ss
            }
          }
        },
        provides: function(ss) {
          ss.pseudoElements2svg = function(ss) {
            var Cs = ss.node,
              ts = void 0 === Cs ? vs : Cs;
            QC.searchPseudoElements && ek(ts)
          }
        }
      },
      mk = !1,
      jk = function(ss) {
        return ss.toLowerCase().split(" ").reduce((function(ss, Cs) {
          var ts = Cs.toLowerCase().split("-"),
            ks = ts[0],
            os = ts.slice(1).join("-");
          if (ks && "h" === os) return ss.flipX = !0, ss;
          if (ks && "v" === os) return ss.flipY = !0, ss;
          if (os = parseFloat(os), isNaN(os)) return ss;
          switch (ks) {
            case "grow":
              ss.size = ss.size + os;
              break;
            case "shrink":
              ss.size = ss.size - os;
              break;
            case "left":
              ss.x = ss.x - os;
              break;
            case "right":
              ss.x = ss.x + os;
              break;
            case "up":
              ss.y = ss.y - os;
              break;
            case "down":
              ss.y = ss.y + os;
              break;
            case "rotate":
              ss.rotate = ss.rotate + os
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
      so = {
        mixout: function() {
          return {
            parse: {
              transform: function(ss) {
                return jk(ss)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ss, Cs) {
              var ts = Cs.getAttribute("data-fa-transform");
              return ts && (ss.transform = jk(ts)), ss
            }
          }
        },
        provides: function(ss) {
          ss.generateAbstractTransformGrouping = function(ss) {
            var Cs = ss.main,
              ts = ss.transform,
              ks = ss.containerWidth,
              os = ss.iconWidth,
              Es = {
                transform: "translate(".concat(ks / 2, " 256)")
              },
              Ps = "translate(".concat(32 * ts.x, ", ").concat(32 * ts.y, ") "),
              Os = "scale(".concat(ts.size / 16 * (ts.flipX ? -1 : 1), ", ").concat(ts.size / 16 * (ts.flipY ? -1 : 1), ") "),
              hs = "rotate(".concat(ts.rotate, " 0 0)"),
              ps = {
                outer: Es,
                inner: {
                  transform: "".concat(Ps, " ").concat(Os, " ").concat(hs)
                },
                path: {
                  transform: "translate(".concat(os / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: zs({}, ps.outer),
              children: [{
                tag: "g",
                attributes: zs({}, ps.inner),
                children: [{
                  tag: Cs.icon.tag,
                  children: Cs.icon.children,
                  attributes: zs(zs({}, Cs.icon.attributes), ps.path)
                }]
              }]
            }
          }
        }
      },
      Co = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function to(ss) {
      var Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ss.attributes && (ss.attributes.fill || Cs) && (ss.attributes.fill = "black"), ss
    }
    var ko = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ss, Cs) {
              var ts = Cs.getAttribute("data-fa-mask"),
                ks = ts ? Ut(ts.split(" ").map((function(ss) {
                  return ss.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return ks.prefix || (ks.prefix = Kt()), ss.mask = ks, ss.maskId = Cs.getAttribute("data-fa-mask-id"), ss
            }
          }
        },
        provides: function(ss) {
          ss.generateAbstractMask = function(ss) {
            var Cs, ts = ss.children,
              ks = ss.attributes,
              os = ss.main,
              Es = ss.mask,
              Ps = ss.maskId,
              Os = ss.transform,
              hs = os.width,
              ps = os.icon,
              xs = Es.width,
              Ds = Es.icon,
              qs = function(ss) {
                var Cs = ss.transform,
                  ts = ss.containerWidth,
                  ks = ss.iconWidth,
                  os = {
                    transform: "translate(".concat(ts / 2, " 256)")
                  },
                  Es = "translate(".concat(32 * Cs.x, ", ").concat(32 * Cs.y, ") "),
                  Ps = "scale(".concat(Cs.size / 16 * (Cs.flipX ? -1 : 1), ", ").concat(Cs.size / 16 * (Cs.flipY ? -1 : 1), ") "),
                  Os = "rotate(".concat(Cs.rotate, " 0 0)");
                return {
                  outer: os,
                  inner: {
                    transform: "".concat(Es, " ").concat(Ps, " ").concat(Os)
                  },
                  path: {
                    transform: "translate(".concat(ks / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Os,
                containerWidth: xs,
                iconWidth: hs
              }),
              fs = {
                tag: "rect",
                attributes: zs(zs({}, Co), {}, {
                  fill: "white"
                })
              },
              Hs = ps.children ? {
                children: ps.children.map(to)
              } : {},
              Ts = {
                tag: "g",
                attributes: zs({}, qs.inner),
                children: [to(zs({
                  tag: ps.tag,
                  attributes: zs(zs({}, ps.attributes), qs.path)
                }, Hs))]
              },
              Ms = {
                tag: "g",
                attributes: zs({}, qs.outer),
                children: [Ts]
              },
              ws = "mask-".concat(Ps || dC()),
              Xs = "clip-".concat(Ps || dC()),
              As = {
                tag: "mask",
                attributes: zs(zs({}, Co), {}, {
                  id: ws,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [fs, Ms]
              },
              Ss = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Xs
                  },
                  children: (Cs = Ds, "g" === Cs.tag ? Cs.children : [Cs])
                }, As]
              };
            return ts.push(Ss, {
              tag: "rect",
              attributes: zs({
                fill: "currentColor",
                "clip-path": "url(#".concat(Xs, ")"),
                mask: "url(#".concat(ws, ")")
              }, Co)
            }), {
              children: ts,
              attributes: ks
            }
          }
        }
      },
      oo = {
        provides: function(ss) {
          var Cs = !1;
          ns.matchMedia && (Cs = ns.matchMedia("(prefers-reduced-motion: reduce)").matches), ss.missingIconAbstract = function() {
            var ss = [],
              ts = {
                fill: "currentColor"
              },
              ks = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ss.push({
              tag: "path",
              attributes: zs(zs({}, ts), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var os = zs(zs({}, ks), {}, {
                attributeName: "opacity"
              }),
              Es = {
                tag: "circle",
                attributes: zs(zs({}, ts), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Cs || Es.children.push({
              tag: "animate",
              attributes: zs(zs({}, ks), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: zs(zs({}, os), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ss.push(Es), ss.push({
              tag: "path",
              attributes: zs(zs({}, ts), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Cs ? [] : [{
                tag: "animate",
                attributes: zs(zs({}, os), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Cs || ss.push({
              tag: "path",
              attributes: zs(zs({}, ts), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: zs(zs({}, os), {}, {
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
    ! function(ss, Cs) {
      var ts = Cs.mixoutsTo;
      rt = ss, Zt = {}, Object.keys(Qt).forEach((function(ss) {
        -1 === Jt.indexOf(ss) && delete Qt[ss]
      })), rt.forEach((function(ss) {
        var Cs = ss.mixout ? ss.mixout() : {};
        if (Object.keys(Cs).forEach((function(ss) {
            "function" === typeof Cs[ss] && (ts[ss] = Cs[ss]), "object" === Ds(Cs[ss]) && Object.keys(Cs[ss]).forEach((function(ks) {
              ts[ss] || (ts[ss] = {}), ts[ss][ks] = Cs[ss][ks]
            }))
          })), ss.hooks) {
          var ks = ss.hooks();
          Object.keys(ks).forEach((function(ss) {
            Zt[ss] || (Zt[ss] = []), Zt[ss].push(ks[ss])
          }))
        }
        ss.provides && ss.provides(Qt)
      }))
    }([ot, Rk, Lk, gk, Uk, Nk, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              nk(), mk = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Vk(It("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            lk && lk.disconnect()
          },
          watch: function(ss) {
            var Cs = ss.observeMutationsRoot;
            mk ? vk() : Vk(It("mutationObserverCallbacks", {
              observeMutationsRoot: Cs
            }))
          }
        }
      }
    }, so, ko, oo, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ss, Cs) {
            var ts = Cs.getAttribute("data-fa-symbol"),
              ks = null !== ts && ("" === ts || ts);
            return ss.symbol = ks, ss
          }
        }
      }
    }], {
      mixoutsTo: jt
    });
    var Eo = jt.noAuto,
      Po = jt.config,
      Oo = jt.library,
      zo = jt.dom,
      ho = jt.parse,
      po = jt.findIconDefinition,
      xo = jt.toHtml,
      Do = jt.icon,
      qo = jt.layer,
      fo = jt.text,
      Ho = jt.counter
  },
  8702: ss => {
    ss.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);