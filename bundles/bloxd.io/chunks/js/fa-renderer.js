/*! For license information please see qj933q.fa-renderer.c38b8dde.chunk.js.LICENSE.txt */
export const id = 39;
export const ids = [39];
export const modules = {
  7927: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      FontAwesomeIcon: () => ks
    });
    var Ts = fs(7920),
      ws = fs(6102),
      Ds = fs.n(ws),
      Ks = fs(53);

    function ls(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function Fs(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss, Qs) {
          if ("object" != typeof ss || !ss) return ss;
          var fs = ss[Symbol.toPrimitive];
          if (void 0 !== fs) {
            var Ts = fs.call(ss, Qs || "default");
            if ("object" != typeof Ts) return Ts;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qs ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == typeof Qs ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function vs(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Us(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? vs(Object(fs), !0).forEach((function(Qs) {
          Fs(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : vs(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function Hs(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || Os(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function as(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return ls(ss)
      }(ss) || function(ss) {
        if ("undefined" != typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || Os(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Bs(ss) {
      return Bs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Bs(ss)
    }

    function Os(ss, Qs) {
      if (ss) {
        if ("string" == typeof ss) return ls(ss, Qs);
        var fs = {}.toString.call(ss).slice(8, -1);
        return "Object" === fs && ss.constructor && (fs = ss.constructor.name), "Map" === fs || "Set" === fs ? Array.from(ss) : "Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs) ? ls(ss, Qs) : void 0
      }
    }
    var As;
    try {
      var Ms = fs(7930);
      As = Ms.version
    } catch (Zs) {
      As = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function ys(ss) {
      var Qs = ss.beat,
        fs = ss.fade,
        Ts = ss.beatFade,
        ws = ss.bounce,
        Ds = ss.shake,
        Ks = ss.flash,
        ls = ss.spin,
        vs = ss.spinPulse,
        Us = ss.spinReverse,
        as = ss.pulse,
        Bs = ss.fixedWidth,
        Os = ss.inverse,
        Ms = ss.border,
        ys = ss.listItem,
        es = ss.flip,
        ns = ss.size,
        Ns = ss.rotation,
        cs = ss.pull,
        Gs = ss.swapOpacity,
        Cs = ss.rotateBy,
        ks = ss.widthAuto,
        hs = function(ss, Qs) {
          for (var fs = Hs(ss.split("-"), 2), Ts = fs[0], ws = fs[1], Ds = Hs(Qs.split("-"), 2), Ks = Ds[0], ls = Ds[1], Fs = Ts.split("."), vs = Ks.split("."), Us = 0; Us < Math.max(Fs.length, vs.length); Us++) {
            var as = Fs[Us] || "0",
              Bs = vs[Us] || "0",
              Os = parseInt(as, 10),
              As = parseInt(Bs, 10);
            if (Os !== As) return Os > As
          }
          for (var Ms = 0; Ms < Math.max(Fs.length, vs.length); Ms++) {
            var ys = Fs[Ms] || "0",
              es = vs[Ms] || "0";
            if (ys !== es && ys.length !== es.length) return ys.length < es.length
          }
          return !(ws && !ls)
        }(As, "7.0.0"),
        Zs = Fs(Fs(Fs(Fs(Fs(Fs({
          "fa-beat": Qs,
          "fa-fade": fs,
          "fa-beat-fade": Ts,
          "fa-bounce": ws,
          "fa-shake": Ds,
          "fa-flash": Ks,
          "fa-spin": ls,
          "fa-spin-reverse": Us,
          "fa-spin-pulse": vs,
          "fa-pulse": as,
          "fa-fw": Bs,
          "fa-inverse": Os,
          "fa-border": Ms,
          "fa-li": ys,
          "fa-flip": !0 === es,
          "fa-flip-horizontal": "horizontal" === es || "both" === es,
          "fa-flip-vertical": "vertical" === es || "both" === es
        }, "fa-".concat(ns), "undefined" !== typeof ns && null !== ns), "fa-rotate-".concat(Ns), "undefined" !== typeof Ns && null !== Ns && 0 !== Ns), "fa-pull-".concat(cs), "undefined" !== typeof cs && null !== cs), "fa-swap-opacity", Gs), "fa-rotate-by", hs && Cs), "fa-width-auto", hs && ks);
      return Object.keys(Zs).map((function(ss) {
        return Zs[ss] ? ss : null
      })).filter((function(ss) {
        return ss
      }))
    }

    function es(ss) {
      return Qs = ss, (Qs -= 0) === Qs ? ss : (ss = ss.replace(/[\-_\s]+(.)?/g, (function(ss, Qs) {
        return Qs ? Qs.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ss.substr(1);
      var Qs
    }
    var ns = ["style"];
    var Ns = !1;
    try {
      Ns = !0
    } catch (Zs) {}

    function cs(ss) {
      return ss && "object" === Bs(ss) && ss.prefix && ss.iconName && ss.icon ? ss : Ts.parse.icon ? Ts.parse.icon(ss) : null === ss ? null : ss && "object" === Bs(ss) && ss.prefix && ss.iconName ? ss : Array.isArray(ss) && 2 === ss.length ? {
        prefix: ss[0],
        iconName: ss[1]
      } : "string" === typeof ss ? {
        prefix: "fas",
        iconName: ss
      } : void 0
    }

    function Gs(ss, Qs) {
      return Array.isArray(Qs) && Qs.length > 0 || !Array.isArray(Qs) && Qs ? Fs({}, ss, Qs) : {}
    }
    var Cs = {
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
      ks = Ks.forwardRef((function(ss, Qs) {
        var fs = Us(Us({}, Cs), ss),
          ws = fs.icon,
          Ds = fs.mask,
          Ks = fs.symbol,
          ls = fs.className,
          Fs = fs.title,
          vs = fs.titleId,
          Hs = fs.maskId,
          Bs = cs(ws),
          Os = Gs("classes", [].concat(as(ys(fs)), as((ls || "").split(" ")))),
          As = Gs("transform", "string" === typeof fs.transform ? Ts.parse.transform(fs.transform) : fs.transform),
          Ms = Gs("mask", cs(Ds)),
          es = (0, Ts.icon)(Bs, Us(Us(Us(Us({}, Os), As), Ms), {}, {
            symbol: Ks,
            title: Fs,
            titleId: vs,
            maskId: Hs
          }));
        if (!es) return function() {
          var ss;
          !Ns && console && "function" === typeof console.error && (ss = console).error.apply(ss, arguments)
        }("Could not find icon", Bs), null;
        var ns = es.abstract,
          ks = {
            ref: Qs
          };
        return Object.keys(fs).forEach((function(ss) {
          Cs.hasOwnProperty(ss) || (ks[ss] = fs[ss])
        })), hs(ns[0], ks)
      }));
    ks.displayName = "FontAwesomeIcon", ks.propTypes = {
      beat: Ds().bool,
      border: Ds().bool,
      beatFade: Ds().bool,
      bounce: Ds().bool,
      className: Ds().string,
      fade: Ds().bool,
      flash: Ds().bool,
      mask: Ds().oneOfType([Ds().object, Ds().array, Ds().string]),
      maskId: Ds().string,
      fixedWidth: Ds().bool,
      inverse: Ds().bool,
      flip: Ds().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Ds().oneOfType([Ds().object, Ds().array, Ds().string]),
      listItem: Ds().bool,
      pull: Ds().oneOf(["right", "left"]),
      pulse: Ds().bool,
      rotation: Ds().oneOf([0, 90, 180, 270]),
      rotateBy: Ds().bool,
      shake: Ds().bool,
      size: Ds().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Ds().bool,
      spinPulse: Ds().bool,
      spinReverse: Ds().bool,
      symbol: Ds().oneOfType([Ds().bool, Ds().string]),
      title: Ds().string,
      titleId: Ds().string,
      transform: Ds().oneOfType([Ds().string, Ds().object]),
      swapOpacity: Ds().bool,
      widthAuto: Ds().bool
    };
    var hs = function ss(Qs, fs) {
      var Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof fs) return fs;
      var ws = (fs.children || []).map((function(fs) {
          return ss(Qs, fs)
        })),
        Ds = Object.keys(fs.attributes || {}).reduce((function(ss, Qs) {
          var Ts = fs.attributes[Qs];
          switch (Qs) {
            case "class":
              ss.attrs.className = Ts, delete fs.attributes.class;
              break;
            case "style":
              ss.attrs.style = Ts.split(";").map((function(ss) {
                return ss.trim()
              })).filter((function(ss) {
                return ss
              })).reduce((function(ss, Qs) {
                var fs, Ts = Qs.indexOf(":"),
                  ws = es(Qs.slice(0, Ts)),
                  Ds = Qs.slice(Ts + 1).trim();
                return ws.startsWith("webkit") ? ss[(fs = ws, fs.charAt(0).toUpperCase() + fs.slice(1))] = Ds : ss[ws] = Ds, ss
              }), {});
              break;
            default:
              0 === Qs.indexOf("aria-") || 0 === Qs.indexOf("data-") ? ss.attrs[Qs.toLowerCase()] = Ts : ss.attrs[es(Qs)] = Ts
          }
          return ss
        }), {
          attrs: {}
        }),
        Ks = Ts.style,
        ls = void 0 === Ks ? {} : Ks,
        Fs = function(ss, Qs) {
          if (null == ss) return {};
          var fs, Ts, ws = function(ss, Qs) {
            if (null == ss) return {};
            var fs = {};
            for (var Ts in ss)
              if ({}.hasOwnProperty.call(ss, Ts)) {
                if (-1 !== Qs.indexOf(Ts)) continue;
                fs[Ts] = ss[Ts]
              } return fs
          }(ss, Qs);
          if (Object.getOwnPropertySymbols) {
            var Ds = Object.getOwnPropertySymbols(ss);
            for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], -1 === Qs.indexOf(fs) && {}.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
          }
          return ws
        }(Ts, ns);
      return Ds.attrs.style = Us(Us({}, Ds.attrs.style), ls), Qs.apply(void 0, [fs.tag, Us(Us({}, Ds.attrs), Fs)].concat(as(ws)))
    }.bind(null, Ks.createElement)
  },
  6104: (ss, Qs, fs) => {
    var Ts = fs(6111);

    function ws() {}

    function Ds() {}
    Ds.resetWarningCache = ws, ss.exports = function() {
      function ss(ss, Qs, fs, ws, Ds, Ks) {
        if (Ks !== Ts) {
          var ls = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ls.name = "Invariant Violation", ls
        }
      }

      function Qs() {
        return ss
      }
      ss.isRequired = ss;
      var fs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: Qs,
        element: ss,
        elementType: ss,
        instanceOf: Qs,
        node: ss,
        objectOf: Qs,
        oneOf: Qs,
        oneOfType: Qs,
        shape: Qs,
        exact: Qs,
        checkPropTypes: Ds,
        resetWarningCache: ws
      };
      return fs.PropTypes = fs, fs
    }
  },
  6102: (ss, Qs, fs) => {
    ss.exports = fs(6104)()
  },
  6111: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7920: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function ws(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, Hs(Ts.key), Ts)
      }
    }

    function Ds(ss, Qs) {
      var fs = "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
      if (!fs) {
        if (Array.isArray(ss) || (fs = Bs(ss)) || Qs && ss && "number" == typeof ss.length) {
          fs && (ss = fs);
          var Ts = 0,
            ws = function() {};
          return {
            s: ws,
            n: function() {
              return Ts >= ss.length ? {
                done: !0
              } : {
                done: !1,
                value: ss[Ts++]
              }
            },
            e: function(ss) {
              throw ss
            },
            f: ws
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Ds, Ks = !0,
        ls = !1;
      return {
        s: function() {
          fs = fs.call(ss)
        },
        n: function() {
          var ss = fs.next();
          return Ks = ss.done, ss
        },
        e: function(ss) {
          ls = !0, Ds = ss
        },
        f: function() {
          try {
            Ks || null == fs.return || fs.return()
          } finally {
            if (ls) throw Ds
          }
        }
      }
    }

    function Ks(ss, Qs, fs) {
      return (Qs = Hs(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function ls(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function Fs(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? ls(Object(fs), !0).forEach((function(Qs) {
          Ks(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : ls(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function vs(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != fs) {
          var Ts, ws, Ds, Ks, ls = [],
            Fs = !0,
            vs = !1;
          try {
            if (Ds = (fs = fs.call(ss)).next, 0 === Qs) {
              if (Object(fs) !== fs) return;
              Fs = !1
            } else
              for (; !(Fs = (Ts = Ds.call(fs)).done) && (ls.push(Ts.value), ls.length !== Qs); Fs = !0);
          } catch (ss) {
            vs = !0, ws = ss
          } finally {
            try {
              if (!Fs && null != fs.return && (Ks = fs.return(), Object(Ks) !== Ks)) return
            } finally {
              if (vs) throw ws
            }
          }
          return ls
        }
      }(ss, Qs) || Bs(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Us(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Ts(ss)
      }(ss) || function(ss) {
        if ("undefined" != typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || Bs(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Hs(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != typeof ss || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != typeof Ts) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == typeof Qs ? Qs : Qs + ""
    }

    function as(ss) {
      return as = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, as(ss)
    }

    function Bs(ss, Qs) {
      if (ss) {
        if ("string" == typeof ss) return Ts(ss, Qs);
        var fs = {}.toString.call(ss).slice(8, -1);
        return "Object" === fs && ss.constructor && (fs = ss.constructor.name), "Map" === fs || "Set" === fs ? Array.from(ss) : "Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs) ? Ts(ss, Qs) : void 0
      }
    }
    fs.r(Qs), fs.d(Qs, {
      api: () => sT,
      config: () => Kw,
      counter: () => Aw,
      dom: () => Fw,
      findIconDefinition: () => Uw,
      icon: () => aw,
      layer: () => Bw,
      library: () => lw,
      noAuto: () => Dw,
      parse: () => vw,
      text: () => Ow,
      toHtml: () => Hw
    });
    var Os = function() {},
      As = {},
      Ms = {},
      ys = null,
      es = {
        mark: Os,
        measure: Os
      };
    try {
      "undefined" !== typeof window && (As = window), "undefined" !== typeof document && (Ms = document), "undefined" !== typeof MutationObserver && (ys = MutationObserver), "undefined" !== typeof performance && (es = performance)
    } catch (gs) {}
    var ns, Ns, cs = (As.navigator || {}).userAgent,
      Gs = void 0 === cs ? "" : cs,
      Cs = As,
      ks = Ms,
      hs = ys,
      Zs = es,
      Ls = (Cs.document, !!ks.documentElement && !!ks.head && "function" === typeof ks.addEventListener && "function" === typeof ks.createElement),
      ds = ~Gs.indexOf("MSIE") || ~Gs.indexOf("Trident/"),
      ts = {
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
      rs = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      us = "classic",
      Is = "duotone",
      ps = "sharp",
      xs = "sharp-duotone",
      qs = "chisel",
      ms = "etch",
      is = "graphite",
      Vs = "jelly",
      Es = "jelly-duo",
      zs = "jelly-fill",
      Ys = "notdog",
      gs = "notdog-duo",
      bs = "slab",
      Ws = "slab-press",
      Xs = "thumbprint",
      Rs = "utility",
      Ps = "utility-duo",
      os = "utility-fill",
      Ss = "whiteboard",
      sQ = [us, Is, ps, xs, qs, ms, is, Vs, Es, zs, Ys, gs, bs, Ws, Xs, Rs, Ps, os, Ss],
      QQ = (Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ks(ns = {}, us, "Classic"), Is, "Duotone"), ps, "Sharp"), xs, "Sharp Duotone"), qs, "Chisel"), ms, "Etch"), is, "Graphite"), Vs, "Jelly"), Es, "Jelly Duo"), zs, "Jelly Fill"), Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ks(ns, Ys, "Notdog"), gs, "Notdog Duo"), bs, "Slab"), Ws, "Slab Press"), Xs, "Thumbprint"), Rs, "Utility"), Ps, "Utility Duo"), os, "Utility Fill"), Ss, "Whiteboard"), new Map([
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
      fQ = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      TQ = {
        fak: "kit",
        "fa-kit": "kit"
      },
      wQ = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      DQ = (Ks(Ks({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      KQ = {
        "kit-duotone": "fakd"
      },
      lQ = "duotone-group",
      FQ = "swap-opacity",
      vQ = "primary",
      UQ = "secondary",
      HQ = (Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ns = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ks(Ns, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Ks(Ks({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      aQ = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      BQ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      OQ = BQ.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      AQ = [].concat(Us(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", lQ, FQ, vQ, UQ]).concat(BQ.map((function(ss) {
        return "".concat(ss, "x")
      }))).concat(OQ.map((function(ss) {
        return "w-".concat(ss)
      }))),
      MQ = "___FONT_AWESOME___",
      yQ = "svg-inline--fa",
      eQ = "data-fa-i2svg",
      nQ = "data-fa-pseudo-element",
      NQ = "data-prefix",
      cQ = "data-icon",
      GQ = "fontawesome-i2svg",
      jQ = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      CQ = ["::before", "::after", ":before", ":after"],
      kQ = function() {
        try {
          return !0
        } catch (ss) {
          return !1
        }
      }();

    function hQ(ss) {
      return new Proxy(ss, {
        get: function(ss, Qs) {
          return Qs in ss ? ss[Qs] : ss[us]
        }
      })
    }
    var ZQ = Fs({}, ts);
    ZQ[us] = Fs(Fs(Fs(Fs({}, {
      "fa-duotone": "duotone"
    }), ts[us]), TQ), wQ);
    var LQ = hQ(ZQ),
      dQ = Fs({}, {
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
    dQ[us] = Fs(Fs(Fs(Fs({}, {
      duotone: "fad"
    }), dQ[us]), DQ), KQ);
    var tQ = hQ(dQ),
      JQ = Fs({}, HQ);
    JQ[us] = Fs(Fs({}, JQ[us]), {
      fak: "fa-kit"
    });
    var rQ = hQ(JQ),
      uQ = Fs({}, {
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
    uQ[us] = Fs(Fs({}, uQ[us]), {
      "fa-kit": "fak"
    });
    hQ(uQ);
    var IQ = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      pQ = "fa-layers-text",
      xQ = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      qQ = (hQ(Fs({}, {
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
      mQ = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      iQ = [].concat(Us(["kit"]), Us(AQ)),
      VQ = Cs.FontAwesomeConfig || {};
    if (ks && "function" === typeof ks.querySelector) {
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
        var Qs = vs(ss, 2),
          fs = Qs[0],
          Ts = Qs[1],
          ws = function(ss) {
            return "" === ss || "false" !== ss && ("true" === ss || ss)
          }(function(ss) {
            var Qs = ks.querySelector("script[" + ss + "]");
            if (Qs) return Qs.getAttribute(ss)
          }(fs));
        void 0 !== ws && null !== ws && (VQ[Ts] = ws)
      }))
    }
    var EQ = {
      styleDefault: "solid",
      familyDefault: us,
      cssPrefix: "fa",
      replacementClass: yQ,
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
    VQ.familyPrefix && (VQ.cssPrefix = VQ.familyPrefix);
    var zQ = Fs(Fs({}, EQ), VQ);
    zQ.autoReplaceSvg || (zQ.observeMutations = !1);
    var YQ = {};
    Object.keys(EQ).forEach((function(ss) {
      Object.defineProperty(YQ, ss, {
        enumerable: !0,
        set: function(Qs) {
          zQ[ss] = Qs, gQ.forEach((function(ss) {
            return ss(YQ)
          }))
        },
        get: function() {
          return zQ[ss]
        }
      })
    })), Object.defineProperty(YQ, "familyPrefix", {
      enumerable: !0,
      set: function(ss) {
        zQ.cssPrefix = ss, gQ.forEach((function(ss) {
          return ss(YQ)
        }))
      },
      get: function() {
        return zQ.cssPrefix
      }
    }), Cs.FontAwesomeConfig = YQ;
    var gQ = [];
    var bQ = 16,
      WQ = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function XQ() {
      for (var ss = 12, Qs = ""; ss-- > 0;) Qs += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Qs
    }

    function RQ(ss) {
      for (var Qs = [], fs = (ss || []).length >>> 0; fs--;) Qs[fs] = ss[fs];
      return Qs
    }

    function PQ(ss) {
      return ss.classList ? RQ(ss.classList) : (ss.getAttribute("class") || "").split(" ").filter((function(ss) {
        return ss
      }))
    }

    function oQ(ss) {
      return "".concat(ss).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function SQ(ss) {
      return Object.keys(ss || {}).reduce((function(Qs, fs) {
        return Qs + "".concat(fs, ": ").concat(ss[fs].trim(), ";")
      }), "")
    }

    function sf(ss) {
      return ss.size !== WQ.size || ss.x !== WQ.x || ss.y !== WQ.y || ss.rotate !== WQ.rotate || ss.flipX || ss.flipY
    }

    function Qf() {
      var ss = "fa",
        Qs = yQ,
        fs = YQ.cssPrefix,
        Ts = YQ.replacementClass,
        ws = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (fs !== ss || Ts !== Qs) {
        var Ds = new RegExp("\\.".concat(ss, "\\-"), "g"),
          Ks = new RegExp("\\--".concat(ss, "\\-"), "g"),
          ls = new RegExp("\\.".concat(Qs), "g");
        ws = ws.replace(Ds, ".".concat(fs, "-")).replace(Ks, "--".concat(fs, "-")).replace(ls, ".".concat(Ts))
      }
      return ws
    }
    var ff = !1;

    function Tf() {
      YQ.autoAddCss && !ff && (! function(ss) {
        if (ss && Ls) {
          var Qs = ks.createElement("style");
          Qs.setAttribute("type", "text/css"), Qs.innerHTML = ss;
          for (var fs = ks.head.childNodes, Ts = null, ws = fs.length - 1; ws > -1; ws--) {
            var Ds = fs[ws],
              Ks = (Ds.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Ks) > -1 && (Ts = Ds)
          }
          ks.head.insertBefore(Qs, Ts)
        }
      }(Qf()), ff = !0)
    }
    var wf = {
        mixout: function() {
          return {
            dom: {
              css: Qf,
              insertCss: Tf
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Tf()
            },
            beforeI2svg: function() {
              Tf()
            }
          }
        }
      },
      Df = Cs || {};
    Df[MQ] || (Df[MQ] = {}), Df[MQ].styles || (Df[MQ].styles = {}), Df[MQ].hooks || (Df[MQ].hooks = {}), Df[MQ].shims || (Df[MQ].shims = []);
    var Kf = Df[MQ],
      lf = [],
      Ff = function() {
        ks.removeEventListener("DOMContentLoaded", Ff), vf = 1, lf.map((function(ss) {
          return ss()
        }))
      },
      vf = !1;

    function Uf(ss) {
      var Qs = ss.tag,
        fs = ss.attributes,
        Ts = void 0 === fs ? {} : fs,
        ws = ss.children,
        Ds = void 0 === ws ? [] : ws;
      return "string" === typeof ss ? oQ(ss) : "<".concat(Qs, " ").concat(function(ss) {
        return Object.keys(ss || {}).reduce((function(Qs, fs) {
          return Qs + "".concat(fs, '="').concat(oQ(ss[fs]), '" ')
        }), "").trim()
      }(Ts), ">").concat(Ds.map(Uf).join(""), "</").concat(Qs, ">")
    }

    function Hf(ss, Qs, fs) {
      if (ss && ss[Qs] && ss[Qs][fs]) return {
        prefix: Qs,
        iconName: fs,
        icon: ss[Qs][fs]
      }
    }
    Ls && ((vf = (ks.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(ks.readyState)) || ks.addEventListener("DOMContentLoaded", Ff));
    var af = function(ss, Qs, fs, Ts) {
      var ws, Ds, Ks, ls = Object.keys(ss),
        Fs = ls.length,
        vs = void 0 !== Ts ? function(ss, Qs) {
          return function(fs, Ts, ws, Ds) {
            return ss.call(Qs, fs, Ts, ws, Ds)
          }
        }(Qs, Ts) : Qs;
      for (void 0 === fs ? (ws = 1, Ks = ss[ls[0]]) : (ws = 0, Ks = fs); ws < Fs; ws++) Ks = vs(Ks, ss[Ds = ls[ws]], Ds, ss);
      return Ks
    };

    function Bf(ss) {
      return 1 !== Us(ss).length ? null : ss.codePointAt(0).toString(16)
    }

    function Of(ss) {
      return Object.keys(ss).reduce((function(Qs, fs) {
        var Ts = ss[fs];
        return !!Ts.icon ? Qs[Ts.iconName] = Ts.icon : Qs[fs] = Ts, Qs
      }), {})
    }

    function Af(ss, Qs) {
      var fs = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Ts = void 0 !== fs && fs,
        ws = Of(Qs);
      "function" !== typeof Kf.hooks.addPack || Ts ? Kf.styles[ss] = Fs(Fs({}, Kf.styles[ss] || {}), ws) : Kf.hooks.addPack(ss, Of(Qs)), "fas" === ss && Af("fa", Qs)
    }
    var Mf = Kf.styles,
      yf = Kf.shims,
      ef = Object.keys(rQ),
      nf = ef.reduce((function(ss, Qs) {
        return ss[Qs] = Object.keys(rQ[Qs]), ss
      }), {}),
      Nf = null,
      Gf = {},
      jf = {},
      Cf = {},
      kf = {},
      hf = {};

    function Zf(ss, Qs) {
      var fs, Ts = Qs.split("-"),
        ws = Ts[0],
        Ds = Ts.slice(1).join("-");
      return ws !== ss || "" === Ds || (fs = Ds, ~iQ.indexOf(fs)) ? null : Ds
    }
    var Lf, df = function() {
      var ss = function(ss) {
        return af(Mf, (function(Qs, fs, Ts) {
          return Qs[Ts] = af(fs, ss, {}), Qs
        }), {})
      };
      Gf = ss((function(ss, Qs, fs) {
        (Qs[3] && (ss[Qs[3]] = fs), Qs[2]) && Qs[2].filter((function(ss) {
          return "number" === typeof ss
        })).forEach((function(Qs) {
          ss[Qs.toString(16)] = fs
        }));
        return ss
      })), jf = ss((function(ss, Qs, fs) {
        (ss[fs] = fs, Qs[2]) && Qs[2].filter((function(ss) {
          return "string" === typeof ss
        })).forEach((function(Qs) {
          ss[Qs] = fs
        }));
        return ss
      })), hf = ss((function(ss, Qs, fs) {
        var Ts = Qs[2];
        return ss[fs] = fs, Ts.forEach((function(Qs) {
          ss[Qs] = fs
        })), ss
      }));
      var Qs = "far" in Mf || YQ.autoFetchSvg,
        fs = af(yf, (function(ss, fs) {
          var Ts = fs[0],
            ws = fs[1],
            Ds = fs[2];
          return "far" !== ws || Qs || (ws = "fas"), "string" === typeof Ts && (ss.names[Ts] = {
            prefix: ws,
            iconName: Ds
          }), "number" === typeof Ts && (ss.unicodes[Ts.toString(16)] = {
            prefix: ws,
            iconName: Ds
          }), ss
        }), {
          names: {},
          unicodes: {}
        });
      Cf = fs.names, kf = fs.unicodes, Nf = If(YQ.styleDefault, {
        family: YQ.familyDefault
      })
    };

    function tf(ss, Qs) {
      return (Gf[ss] || {})[Qs]
    }

    function Jf(ss, Qs) {
      return (hf[ss] || {})[Qs]
    }

    function rf(ss) {
      return Cf[ss] || {
        prefix: null,
        iconName: null
      }
    }

    function uf() {
      return Nf
    }
    Lf = function(ss) {
      Nf = If(ss.styleDefault, {
        family: YQ.familyDefault
      })
    }, gQ.push(Lf), df();

    function If(ss) {
      var Qs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        fs = void 0 === Qs ? us : Qs,
        Ts = LQ[fs][ss];
      if (fs === Is && !ss) return "fad";
      var ws = tQ[fs][ss] || tQ[fs][Ts],
        Ds = ss in Kf.styles ? ss : null;
      return ws || Ds || null
    }

    function pf(ss) {
      return ss.sort().filter((function(ss, Qs, fs) {
        return fs.indexOf(ss) === Qs
      }))
    }
    var xf = aQ.concat(fQ);

    function qf(ss) {
      var Qs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        fs = void 0 !== Qs && Qs,
        Ts = null,
        ws = pf(ss.filter((function(ss) {
          return xf.includes(ss)
        }))),
        Ds = pf(ss.filter((function(ss) {
          return !xf.includes(ss)
        }))),
        Ks = vs(ws.filter((function(ss) {
          return Ts = ss, !rs.includes(ss)
        })), 1)[0],
        ls = void 0 === Ks ? null : Ks,
        Us = function(ss) {
          var Qs = us,
            fs = ef.reduce((function(ss, Qs) {
              return ss[Qs] = "".concat(YQ.cssPrefix, "-").concat(Qs), ss
            }), {});
          return sQ.forEach((function(Ts) {
            (ss.includes(fs[Ts]) || ss.some((function(ss) {
              return nf[Ts].includes(ss)
            }))) && (Qs = Ts)
          })), Qs
        }(ws),
        Hs = Fs(Fs({}, function(ss) {
          var Qs = [],
            fs = null;
          return ss.forEach((function(ss) {
            var Ts = Zf(YQ.cssPrefix, ss);
            Ts ? fs = Ts : ss && Qs.push(ss)
          })), {
            iconName: fs,
            rest: Qs
          }
        }(Ds)), {}, {
          prefix: If(ls, {
            family: Us
          })
        });
      return Fs(Fs(Fs({}, Hs), function(ss) {
        var Qs = ss.values,
          fs = ss.family,
          Ts = ss.canonical,
          ws = ss.givenPrefix,
          Ds = void 0 === ws ? "" : ws,
          Ks = ss.styles,
          ls = void 0 === Ks ? {} : Ks,
          Fs = ss.config,
          vs = void 0 === Fs ? {} : Fs,
          Us = fs === Is,
          Hs = Qs.includes("fa-duotone") || Qs.includes("fad"),
          as = "duotone" === vs.familyDefault,
          Bs = "fad" === Ts.prefix || "fa-duotone" === Ts.prefix;
        !Us && (Hs || as || Bs) && (Ts.prefix = "fad");
        (Qs.includes("fa-brands") || Qs.includes("fab")) && (Ts.prefix = "fab");
        if (!Ts.prefix && mf.includes(fs)) {
          if (Object.keys(ls).find((function(ss) {
              return Vf.includes(ss)
            })) || vs.autoFetchSvg) {
            var Os = QQ.get(fs).defaultShortPrefixId;
            Ts.prefix = Os, Ts.iconName = Jf(Ts.prefix, Ts.iconName) || Ts.iconName
          }
        }
        "fa" !== Ts.prefix && "fa" !== Ds || (Ts.prefix = uf() || "fas");
        return Ts
      }({
        values: ss,
        family: Us,
        styles: Mf,
        config: YQ,
        canonical: Hs,
        givenPrefix: Ts
      })), function(ss, Qs, fs) {
        var Ts = fs.prefix,
          ws = fs.iconName;
        if (ss || !Ts || !ws) return {
          prefix: Ts,
          iconName: ws
        };
        var Ds = "fa" === Qs ? rf(ws) : {},
          Ks = Jf(Ts, ws);
        ws = Ds.iconName || Ks || ws, "far" !== (Ts = Ds.prefix || Ts) || Mf.far || !Mf.fas || YQ.autoFetchSvg || (Ts = "fas");
        return {
          prefix: Ts,
          iconName: ws
        }
      }(fs, Ts, Hs))
    }
    var mf = sQ.filter((function(ss) {
        return ss !== us || ss !== Is
      })),
      Vf = Object.keys(HQ).filter((function(ss) {
        return ss !== us
      })).map((function(ss) {
        return Object.keys(HQ[ss])
      })).flat();
    var Ef = function() {
        return function(ss, Qs, fs) {
          return Qs && ws(ss.prototype, Qs), fs && ws(ss, fs), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), ss
        }((function ss() {
          ! function(ss, Qs) {
            if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
          }(this, ss), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ss = this, Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
            var ws = fs.reduce(this._pullDefinitions, {});
            Object.keys(ws).forEach((function(Qs) {
              ss.definitions[Qs] = Fs(Fs({}, ss.definitions[Qs] || {}), ws[Qs]), Af(Qs, ws[Qs]);
              var fs = rQ[us][Qs];
              fs && Af(fs, ws[Qs]), df()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ss, Qs) {
            var fs = Qs.prefix && Qs.iconName && Qs.icon ? {
              0: Qs
            } : Qs;
            return Object.keys(fs).map((function(Qs) {
              var Ts = fs[Qs],
                ws = Ts.prefix,
                Ds = Ts.iconName,
                Ks = Ts.icon,
                ls = Ks[2];
              ss[ws] || (ss[ws] = {}), ls.length > 0 && ls.forEach((function(Qs) {
                "string" === typeof Qs && (ss[ws][Qs] = Ks)
              })), ss[ws][Ds] = Ks
            })), ss
          }
        }])
      }(),
      zf = [],
      Yf = {},
      gf = {},
      bf = Object.keys(gf);

    function Wf(ss, Qs) {
      for (var fs = arguments.length, Ts = new Array(fs > 2 ? fs - 2 : 0), ws = 2; ws < fs; ws++) Ts[ws - 2] = arguments[ws];
      return (Yf[ss] || []).forEach((function(ss) {
        Qs = ss.apply(null, [Qs].concat(Ts))
      })), Qs
    }

    function Xf(ss) {
      for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
      (Yf[ss] || []).forEach((function(ss) {
        ss.apply(null, fs)
      }))
    }

    function Rf() {
      var ss = arguments[0],
        Qs = Array.prototype.slice.call(arguments, 1);
      return gf[ss] ? gf[ss].apply(null, Qs) : void 0
    }

    function Pf(ss) {
      "fa" === ss.prefix && (ss.prefix = "fas");
      var Qs = ss.iconName,
        fs = ss.prefix || uf();
      if (Qs) return Qs = Jf(fs, Qs) || Qs, Hf(of.definitions, fs, Qs) || Hf(Kf.styles, fs, Qs)
    }
    var of = new Ef, Sf = {
      i2svg: function() {
        var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return Ls ? (Xf("beforeI2svg", ss), Rf("pseudoElements2svg", ss), Rf("i2svg", ss)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
      },
      watch: function() {
        var ss, Qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          fs = Qs.autoReplaceSvgRoot;
        !1 === YQ.autoReplaceSvg && (YQ.autoReplaceSvg = !0), YQ.observeMutations = !0, ss = function() {
          QT({
            autoReplaceSvgRoot: fs
          }), Xf("watch", Qs)
        }, Ls && (vf ? setTimeout(ss, 0) : lf.push(ss))
      }
    }, sT = {
      noAuto: function() {
        YQ.autoReplaceSvg = !1, YQ.observeMutations = !1, Xf("noAuto")
      },
      config: YQ,
      dom: Sf,
      parse: {
        icon: function(ss) {
          if (null === ss) return null;
          if ("object" === as(ss) && ss.prefix && ss.iconName) return {
            prefix: ss.prefix,
            iconName: Jf(ss.prefix, ss.iconName) || ss.iconName
          };
          if (Array.isArray(ss) && 2 === ss.length) {
            var Qs = 0 === ss[1].indexOf("fa-") ? ss[1].slice(3) : ss[1],
              fs = If(ss[0]);
            return {
              prefix: fs,
              iconName: Jf(fs, Qs) || Qs
            }
          }
          if ("string" === typeof ss && (ss.indexOf("".concat(YQ.cssPrefix, "-")) > -1 || ss.match(IQ))) {
            var Ts = qf(ss.split(" "), {
              skipLookups: !0
            });
            return {
              prefix: Ts.prefix || uf(),
              iconName: Jf(Ts.prefix, Ts.iconName) || Ts.iconName
            }
          }
          if ("string" === typeof ss) {
            var ws = uf();
            return {
              prefix: ws,
              iconName: Jf(ws, ss) || ss
            }
          }
        }
      },
      library: of,
      findIconDefinition: Pf,
      toHtml: Uf
    }, QT = function() {
      var ss = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
        Qs = void 0 === ss ? ks : ss;
      (Object.keys(Kf.styles).length > 0 || YQ.autoFetchSvg) && Ls && YQ.autoReplaceSvg && sT.dom.i2svg({
        node: Qs
      })
    };

    function fT(ss, Qs) {
      return Object.defineProperty(ss, "abstract", {
        get: Qs
      }), Object.defineProperty(ss, "html", {
        get: function() {
          return ss.abstract.map((function(ss) {
            return Uf(ss)
          }))
        }
      }), Object.defineProperty(ss, "node", {
        get: function() {
          if (Ls) {
            var Qs = ks.createElement("div");
            return Qs.innerHTML = ss.html, Qs.children
          }
        }
      }), ss
    }

    function TT(ss) {
      var Qs = ss.icons,
        fs = Qs.main,
        Ts = Qs.mask,
        ws = ss.prefix,
        Ds = ss.iconName,
        Ks = ss.transform,
        ls = ss.symbol,
        vs = ss.maskId,
        Us = ss.extra,
        Hs = ss.watchable,
        as = void 0 !== Hs && Hs,
        Bs = Ts.found ? Ts : fs,
        Os = Bs.width,
        As = Bs.height,
        Ms = [YQ.replacementClass, Ds ? "".concat(YQ.cssPrefix, "-").concat(Ds) : ""].filter((function(ss) {
          return -1 === Us.classes.indexOf(ss)
        })).filter((function(ss) {
          return "" !== ss || !!ss
        })).concat(Us.classes).join(" "),
        ys = {
          children: [],
          attributes: Fs(Fs({}, Us.attributes), {}, {
            "data-prefix": ws,
            "data-icon": Ds,
            class: Ms,
            role: Us.attributes.role || "img",
            viewBox: "0 0 ".concat(Os, " ").concat(As)
          })
        };
      (function(ss) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Qs) {
          return Qs in ss
        }))
      })(Us.attributes) || Us.attributes["aria-hidden"] || (ys.attributes["aria-hidden"] = "true"), as && (ys.attributes[eQ] = "");
      var es = Fs(Fs({}, ys), {}, {
          prefix: ws,
          iconName: Ds,
          main: fs,
          mask: Ts,
          maskId: vs,
          transform: Ks,
          symbol: ls,
          styles: Fs({}, Us.styles)
        }),
        ns = Ts.found && fs.found ? Rf("generateAbstractMask", es) || {
          children: [],
          attributes: {}
        } : Rf("generateAbstractIcon", es) || {
          children: [],
          attributes: {}
        },
        Ns = ns.children,
        cs = ns.attributes;
      return es.children = Ns, es.attributes = cs, ls ? function(ss) {
        var Qs = ss.prefix,
          fs = ss.iconName,
          Ts = ss.children,
          ws = ss.attributes,
          Ds = ss.symbol,
          Ks = !0 === Ds ? "".concat(Qs, "-").concat(YQ.cssPrefix, "-").concat(fs) : Ds;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Fs(Fs({}, ws), {}, {
              id: Ks
            }),
            children: Ts
          }]
        }]
      }(es) : function(ss) {
        var Qs = ss.children,
          fs = ss.main,
          Ts = ss.mask,
          ws = ss.attributes,
          Ds = ss.styles,
          Ks = ss.transform;
        if (sf(Ks) && fs.found && !Ts.found) {
          var ls = {
            x: fs.width / fs.height / 2,
            y: .5
          };
          ws.style = SQ(Fs(Fs({}, Ds), {}, {
            "transform-origin": "".concat(ls.x + Ks.x / 16, "em ").concat(ls.y + Ks.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: ws,
          children: Qs
        }]
      }(es)
    }

    function wT(ss) {
      var Qs = ss.content,
        fs = ss.width,
        Ts = ss.height,
        ws = ss.transform,
        Ds = ss.extra,
        Ks = ss.watchable,
        ls = void 0 !== Ks && Ks,
        vs = Fs(Fs({}, Ds.attributes), {}, {
          class: Ds.classes.join(" ")
        });
      ls && (vs[eQ] = "");
      var Us = Fs({}, Ds.styles);
      sf(ws) && (Us.transform = function(ss) {
        var Qs = ss.transform,
          fs = ss.width,
          Ts = void 0 === fs ? 16 : fs,
          ws = ss.height,
          Ds = void 0 === ws ? 16 : ws,
          Ks = ss.startCentered,
          ls = void 0 !== Ks && Ks,
          Fs = "";
        return Fs += ls && ds ? "translate(".concat(Qs.x / bQ - Ts / 2, "em, ").concat(Qs.y / bQ - Ds / 2, "em) ") : ls ? "translate(calc(-50% + ".concat(Qs.x / bQ, "em), calc(-50% + ").concat(Qs.y / bQ, "em)) ") : "translate(".concat(Qs.x / bQ, "em, ").concat(Qs.y / bQ, "em) "), Fs += "scale(".concat(Qs.size / bQ * (Qs.flipX ? -1 : 1), ", ").concat(Qs.size / bQ * (Qs.flipY ? -1 : 1), ") "), Fs + "rotate(".concat(Qs.rotate, "deg) ")
      }({
        transform: ws,
        startCentered: !0,
        width: fs,
        height: Ts
      }), Us["-webkit-transform"] = Us.transform);
      var Hs = SQ(Us);
      Hs.length > 0 && (vs.style = Hs);
      var as = [];
      return as.push({
        tag: "span",
        attributes: vs,
        children: [Qs]
      }), as
    }
    var DT = Kf.styles;

    function KT(ss) {
      var Qs = ss[0],
        fs = ss[1],
        Ts = vs(ss.slice(4), 1)[0];
      return {
        found: !0,
        width: Qs,
        height: fs,
        icon: Array.isArray(Ts) ? {
          tag: "g",
          attributes: {
            class: "".concat(YQ.cssPrefix, "-").concat(mQ.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(YQ.cssPrefix, "-").concat(mQ.SECONDARY),
              fill: "currentColor",
              d: Ts[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(YQ.cssPrefix, "-").concat(mQ.PRIMARY),
              fill: "currentColor",
              d: Ts[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Ts
          }
        }
      }
    }
    var lT = {
      found: !1,
      width: 512,
      height: 512
    };

    function FT(ss, Qs) {
      var fs = Qs;
      return "fa" === Qs && null !== YQ.styleDefault && (Qs = uf()), new Promise((function(Ts, ws) {
        if ("fa" === fs) {
          var Ds = rf(ss) || {};
          ss = Ds.iconName || ss, Qs = Ds.prefix || Qs
        }
        if (ss && Qs && DT[Qs] && DT[Qs][ss]) return Ts(KT(DT[Qs][ss]));
        ! function(ss, Qs) {
          kQ || YQ.showMissingIcons || !ss || console.error('Icon with name "'.concat(ss, '" and prefix "').concat(Qs, '" is missing.'))
        }(ss, Qs), Ts(Fs(Fs({}, lT), {}, {
          icon: YQ.showMissingIcons && ss && Rf("missingIconAbstract") || {}
        }))
      }))
    }
    var vT = function() {},
      UT = YQ.measurePerformance && Zs && Zs.mark && Zs.measure ? Zs : {
        mark: vT,
        measure: vT
      },
      HT = 'FA "7.2.0"',
      aT = function(ss) {
        UT.mark("".concat(HT, " ").concat(ss, " ends")), UT.measure("".concat(HT, " ").concat(ss), "".concat(HT, " ").concat(ss, " begins"), "".concat(HT, " ").concat(ss, " ends"))
      },
      BT = function(ss) {
        return UT.mark("".concat(HT, " ").concat(ss, " begins")),
          function() {
            return aT(ss)
          }
      },
      OT = function() {};

    function AT(ss) {
      return "string" === typeof(ss.getAttribute ? ss.getAttribute(eQ) : null)
    }

    function MT(ss) {
      return ks.createElementNS("http://www.w3.org/2000/svg", ss)
    }

    function yT(ss) {
      return ks.createElement(ss)
    }

    function eT(ss) {
      var Qs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        fs = void 0 === Qs ? "svg" === ss.tag ? MT : yT : Qs;
      if ("string" === typeof ss) return ks.createTextNode(ss);
      var Ts = fs(ss.tag);
      return Object.keys(ss.attributes || []).forEach((function(Qs) {
        Ts.setAttribute(Qs, ss.attributes[Qs])
      })), (ss.children || []).forEach((function(ss) {
        Ts.appendChild(eT(ss, {
          ceFn: fs
        }))
      })), Ts
    }
    var nT = {
      replace: function(ss) {
        var Qs = ss[0];
        if (Qs.parentNode)
          if (ss[1].forEach((function(ss) {
              Qs.parentNode.insertBefore(eT(ss), Qs)
            })), null === Qs.getAttribute(eQ) && YQ.keepOriginalSource) {
            var fs = ks.createComment(function(ss) {
              var Qs = " ".concat(ss.outerHTML, " ");
              return "".concat(Qs, "Font Awesome fontawesome.com ")
            }(Qs));
            Qs.parentNode.replaceChild(fs, Qs)
          } else Qs.remove()
      },
      nest: function(ss) {
        var Qs = ss[0],
          fs = ss[1];
        if (~PQ(Qs).indexOf(YQ.replacementClass)) return nT.replace(ss);
        var Ts = new RegExp("".concat(YQ.cssPrefix, "-.*"));
        if (delete fs[0].attributes.id, fs[0].attributes.class) {
          var ws = fs[0].attributes.class.split(" ").reduce((function(ss, Qs) {
            return Qs === YQ.replacementClass || Qs.match(Ts) ? ss.toSvg.push(Qs) : ss.toNode.push(Qs), ss
          }), {
            toNode: [],
            toSvg: []
          });
          fs[0].attributes.class = ws.toSvg.join(" "), 0 === ws.toNode.length ? Qs.removeAttribute("class") : Qs.setAttribute("class", ws.toNode.join(" "))
        }
        var Ds = fs.map((function(ss) {
          return Uf(ss)
        })).join("\n");
        Qs.setAttribute(eQ, ""), Qs.innerHTML = Ds
      }
    };

    function NT(ss) {
      ss()
    }

    function cT(ss, Qs) {
      var fs = "function" === typeof Qs ? Qs : OT;
      if (0 === ss.length) fs();
      else {
        var Ts = NT;
        "async" === YQ.mutateApproach && (Ts = Cs.requestAnimationFrame || NT), Ts((function() {
          var Qs = !0 === YQ.autoReplaceSvg ? nT.replace : nT[YQ.autoReplaceSvg] || nT.replace,
            Ts = BT("mutate");
          ss.map(Qs), Ts(), fs()
        }))
      }
    }
    var GT = !1;

    function jT() {
      GT = !0
    }

    function CT() {
      GT = !1
    }
    var kT = null;

    function hT(ss) {
      if (hs && YQ.observeMutations) {
        var Qs = ss.treeCallback,
          fs = void 0 === Qs ? OT : Qs,
          Ts = ss.nodeCallback,
          ws = void 0 === Ts ? OT : Ts,
          Ds = ss.pseudoElementsCallback,
          Ks = void 0 === Ds ? OT : Ds,
          ls = ss.observeMutationsRoot,
          Fs = void 0 === ls ? ks : ls;
        kT = new hs((function(ss) {
          if (!GT) {
            var Qs = uf();
            RQ(ss).forEach((function(ss) {
              if ("childList" === ss.type && ss.addedNodes.length > 0 && !AT(ss.addedNodes[0]) && (YQ.searchPseudoElements && Ks(ss.target), fs(ss.target)), "attributes" === ss.type && ss.target.parentNode && YQ.searchPseudoElements && Ks([ss.target], !0), "attributes" === ss.type && AT(ss.target) && ~qQ.indexOf(ss.attributeName))
                if ("class" === ss.attributeName && function(ss) {
                    var Qs = ss.getAttribute ? ss.getAttribute(NQ) : null,
                      fs = ss.getAttribute ? ss.getAttribute(cQ) : null;
                    return Qs && fs
                  }(ss.target)) {
                  var Ts = qf(PQ(ss.target)),
                    Ds = Ts.prefix,
                    ls = Ts.iconName;
                  ss.target.setAttribute(NQ, Ds || Qs), ls && ss.target.setAttribute(cQ, ls)
                } else(Fs = ss.target) && Fs.classList && Fs.classList.contains && Fs.classList.contains(YQ.replacementClass) && ws(ss.target);
              var Fs
            }))
          }
        })), Ls && kT.observe(Fs, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function ZT(ss) {
      var Qs, fs, Ts = ss.getAttribute("data-prefix"),
        ws = ss.getAttribute("data-icon"),
        Ds = void 0 !== ss.innerText ? ss.innerText.trim() : "",
        Ks = qf(PQ(ss));
      return Ks.prefix || (Ks.prefix = uf()), Ts && ws && (Ks.prefix = Ts, Ks.iconName = ws), Ks.iconName && Ks.prefix || (Ks.prefix && Ds.length > 0 && (Ks.iconName = (Qs = Ks.prefix, fs = ss.innerText, (jf[Qs] || {})[fs] || tf(Ks.prefix, Bf(ss.innerText)))), !Ks.iconName && YQ.autoFetchSvg && ss.firstChild && ss.firstChild.nodeType === Node.TEXT_NODE && (Ks.iconName = ss.firstChild.data)), Ks
    }

    function LT(ss) {
      var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        fs = ZT(ss),
        Ts = fs.iconName,
        ws = fs.prefix,
        Ds = fs.rest,
        Ks = function(ss) {
          return RQ(ss.attributes).reduce((function(ss, Qs) {
            return "class" !== ss.name && "style" !== ss.name && (ss[Qs.name] = Qs.value), ss
          }), {})
        }(ss),
        ls = Wf("parseNodeAttributes", {}, ss),
        vs = Qs.styleParser ? function(ss) {
          var Qs = ss.getAttribute("style"),
            fs = [];
          return Qs && (fs = Qs.split(";").reduce((function(ss, Qs) {
            var fs = Qs.split(":"),
              Ts = fs[0],
              ws = fs.slice(1);
            return Ts && ws.length > 0 && (ss[Ts] = ws.join(":").trim()), ss
          }), {})), fs
        }(ss) : [];
      return Fs({
        iconName: Ts,
        prefix: ws,
        transform: WQ,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Ds,
          styles: vs,
          attributes: Ks
        }
      }, ls)
    }
    var dT = Kf.styles;

    function tT(ss) {
      var Qs = "nest" === YQ.autoReplaceSvg ? LT(ss, {
        styleParser: !1
      }) : LT(ss);
      return ~Qs.extra.classes.indexOf(pQ) ? Rf("generateLayersText", ss, Qs) : Rf("generateSvgReplacementMutation", ss, Qs)
    }

    function JT(ss) {
      var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Ls) return Promise.resolve();
      var fs = ks.documentElement.classList,
        Ts = function(ss) {
          return fs.add("".concat(GQ, "-").concat(ss))
        },
        ws = function(ss) {
          return fs.remove("".concat(GQ, "-").concat(ss))
        },
        Ds = YQ.autoFetchSvg ? [].concat(Us(fQ), Us(aQ)) : rs.concat(Object.keys(dT));
      Ds.includes("fa") || Ds.push("fa");
      var Ks = [".".concat(pQ, ":not([").concat(eQ, "])")].concat(Ds.map((function(ss) {
        return ".".concat(ss, ":not([").concat(eQ, "])")
      }))).join(", ");
      if (0 === Ks.length) return Promise.resolve();
      var ls = [];
      try {
        ls = RQ(ss.querySelectorAll(Ks))
      } catch (Hs) {}
      if (!(ls.length > 0)) return Promise.resolve();
      Ts("pending"), ws("complete");
      var Fs = BT("onTree"),
        vs = ls.reduce((function(ss, Qs) {
          try {
            var fs = tT(Qs);
            fs && ss.push(fs)
          } catch (Hs) {
            kQ || "MissingIcon" === Hs.name && console.error(Hs)
          }
          return ss
        }), []);
      return new Promise((function(ss, fs) {
        Promise.all(vs).then((function(fs) {
          cT(fs, (function() {
            Ts("active"), Ts("complete"), ws("pending"), "function" === typeof Qs && Qs(), Fs(), ss()
          }))
        })).catch((function(ss) {
          Fs(), fs(ss)
        }))
      }))
    }

    function rT(ss) {
      var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      tT(ss).then((function(ss) {
        ss && cT([ss], Qs)
      }))
    }
    var uT = function(ss) {
        var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          fs = Qs.transform,
          Ts = void 0 === fs ? WQ : fs,
          ws = Qs.symbol,
          Ds = void 0 !== ws && ws,
          Ks = Qs.mask,
          ls = void 0 === Ks ? null : Ks,
          vs = Qs.maskId,
          Us = void 0 === vs ? null : vs,
          Hs = Qs.classes,
          as = void 0 === Hs ? [] : Hs,
          Bs = Qs.attributes,
          Os = void 0 === Bs ? {} : Bs,
          As = Qs.styles,
          Ms = void 0 === As ? {} : As;
        if (ss) {
          var ys = ss.prefix,
            es = ss.iconName,
            ns = ss.icon;
          return fT(Fs({
            type: "icon"
          }, ss), (function() {
            return Xf("beforeDOMElementCreation", {
              iconDefinition: ss,
              params: Qs
            }), TT({
              icons: {
                main: KT(ns),
                mask: ls ? KT(ls.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: ys,
              iconName: es,
              transform: Fs(Fs({}, WQ), Ts),
              symbol: Ds,
              maskId: Us,
              extra: {
                attributes: Os,
                styles: Ms,
                classes: as
              }
            })
          }))
        }
      },
      IT = {
        mixout: function() {
          return {
            icon: (ss = uT, function(Qs) {
              var fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ts = (Qs || {}).icon ? Qs : Pf(Qs || {}),
                ws = fs.mask;
              return ws && (ws = (ws || {}).icon ? ws : Pf(ws || {})), ss(Ts, Fs(Fs({}, fs), {}, {
                mask: ws
              }))
            })
          };
          var ss
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ss) {
              return ss.treeCallback = JT, ss.nodeCallback = rT, ss
            }
          }
        },
        provides: function(ss) {
          ss.i2svg = function(ss) {
            var Qs = ss.node,
              fs = void 0 === Qs ? ks : Qs,
              Ts = ss.callback;
            return JT(fs, void 0 === Ts ? function() {} : Ts)
          }, ss.generateSvgReplacementMutation = function(ss, Qs) {
            var fs = Qs.iconName,
              Ts = Qs.prefix,
              ws = Qs.transform,
              Ds = Qs.symbol,
              Ks = Qs.mask,
              ls = Qs.maskId,
              Fs = Qs.extra;
            return new Promise((function(Qs, Us) {
              Promise.all([FT(fs, Ts), Ks.iconName ? FT(Ks.iconName, Ks.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Ks) {
                var Us = vs(Ks, 2),
                  Hs = Us[0],
                  as = Us[1];
                Qs([ss, TT({
                  icons: {
                    main: Hs,
                    mask: as
                  },
                  prefix: Ts,
                  iconName: fs,
                  transform: ws,
                  symbol: Ds,
                  maskId: ls,
                  extra: Fs,
                  watchable: !0
                })])
              })).catch(Us)
            }))
          }, ss.generateAbstractIcon = function(ss) {
            var Qs, fs = ss.children,
              Ts = ss.attributes,
              ws = ss.main,
              Ds = ss.transform,
              Ks = SQ(ss.styles);
            return Ks.length > 0 && (Ts.style = Ks), sf(Ds) && (Qs = Rf("generateAbstractTransformGrouping", {
              main: ws,
              transform: Ds,
              containerWidth: ws.width,
              iconWidth: ws.width
            })), fs.push(Qs || ws.icon), {
              children: fs,
              attributes: Ts
            }
          }
        }
      },
      pT = {
        mixout: function() {
          return {
            layer: function(ss) {
              var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                fs = Qs.classes,
                Ts = void 0 === fs ? [] : fs;
              return fT({
                type: "layer"
              }, (function() {
                Xf("beforeDOMElementCreation", {
                  assembler: ss,
                  params: Qs
                });
                var fs = [];
                return ss((function(ss) {
                  Array.isArray(ss) ? ss.map((function(ss) {
                    fs = fs.concat(ss.abstract)
                  })) : fs = fs.concat(ss.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(YQ.cssPrefix, "-layers")].concat(Us(Ts)).join(" ")
                  },
                  children: fs
                }]
              }))
            }
          }
        }
      },
      xT = {
        mixout: function() {
          return {
            counter: function(ss) {
              var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                fs = Qs.title,
                Ts = void 0 === fs ? null : fs,
                ws = Qs.classes,
                Ds = void 0 === ws ? [] : ws,
                Ks = Qs.attributes,
                ls = void 0 === Ks ? {} : Ks,
                vs = Qs.styles,
                Hs = void 0 === vs ? {} : vs;
              return fT({
                type: "counter",
                content: ss
              }, (function() {
                return Xf("beforeDOMElementCreation", {
                    content: ss,
                    params: Qs
                  }),
                  function(ss) {
                    var Qs = ss.content,
                      fs = ss.extra,
                      Ts = Fs(Fs({}, fs.attributes), {}, {
                        class: fs.classes.join(" ")
                      }),
                      ws = SQ(fs.styles);
                    ws.length > 0 && (Ts.style = ws);
                    var Ds = [];
                    return Ds.push({
                      tag: "span",
                      attributes: Ts,
                      children: [Qs]
                    }), Ds
                  }({
                    content: ss.toString(),
                    title: Ts,
                    extra: {
                      attributes: ls,
                      styles: Hs,
                      classes: ["".concat(YQ.cssPrefix, "-layers-counter")].concat(Us(Ds))
                    }
                  })
              }))
            }
          }
        }
      },
      qT = {
        mixout: function() {
          return {
            text: function(ss) {
              var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                fs = Qs.transform,
                Ts = void 0 === fs ? WQ : fs,
                ws = Qs.classes,
                Ds = void 0 === ws ? [] : ws,
                Ks = Qs.attributes,
                ls = void 0 === Ks ? {} : Ks,
                vs = Qs.styles,
                Hs = void 0 === vs ? {} : vs;
              return fT({
                type: "text",
                content: ss
              }, (function() {
                return Xf("beforeDOMElementCreation", {
                  content: ss,
                  params: Qs
                }), wT({
                  content: ss,
                  transform: Fs(Fs({}, WQ), Ts),
                  extra: {
                    attributes: ls,
                    styles: Hs,
                    classes: ["".concat(YQ.cssPrefix, "-layers-text")].concat(Us(Ds))
                  }
                })
              }))
            }
          }
        },
        provides: function(ss) {
          ss.generateLayersText = function(ss, Qs) {
            var fs = Qs.transform,
              Ts = Qs.extra,
              ws = null,
              Ds = null;
            if (ds) {
              var Ks = parseInt(getComputedStyle(ss).fontSize, 10),
                ls = ss.getBoundingClientRect();
              ws = ls.width / Ks, Ds = ls.height / Ks
            }
            return Promise.resolve([ss, wT({
              content: ss.innerHTML,
              width: ws,
              height: Ds,
              transform: fs,
              extra: Ts,
              watchable: !0
            })])
          }
        }
      },
      mT = new RegExp('"', "ug"),
      iT = [1105920, 1112319],
      VT = Fs(Fs(Fs(Fs({}, {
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
      ET = Object.keys(VT).reduce((function(ss, Qs) {
        return ss[Qs.toLowerCase()] = VT[Qs], ss
      }), {}),
      zT = Object.keys(ET).reduce((function(ss, Qs) {
        var fs = ET[Qs];
        return ss[Qs] = fs[900] || Us(Object.entries(fs))[0][1], ss
      }), {});

    function YT(ss, Qs) {
      var fs = "".concat("data-fa-pseudo-element-pending").concat(Qs.replace(":", "-"));
      return new Promise((function(Ts, ws) {
        if (null !== ss.getAttribute(fs)) return Ts();
        var Ds = RQ(ss.children).filter((function(ss) {
            return ss.getAttribute(nQ) === Qs
          }))[0],
          Ks = Cs.getComputedStyle(ss, Qs),
          ls = Ks.getPropertyValue("font-family"),
          vs = ls.match(xQ),
          Hs = Ks.getPropertyValue("font-weight"),
          as = Ks.getPropertyValue("content");
        if (Ds && !vs) return ss.removeChild(Ds), Ts();
        if (vs && "none" !== as && "" !== as) {
          var Bs = Ks.getPropertyValue("content"),
            Os = function(ss, Qs) {
              var fs = ss.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Ts = parseInt(Qs),
                ws = isNaN(Ts) ? "normal" : Ts;
              return (ET[fs] || {})[ws] || zT[fs]
            }(ls, Hs),
            As = function(ss) {
              return Bf(Us(ss.replace(mT, ""))[0] || "")
            }(Bs),
            Ms = vs[0].startsWith("FontAwesome"),
            ys = function(ss) {
              var Qs = ss.getPropertyValue("font-feature-settings").includes("ss01"),
                fs = ss.getPropertyValue("content").replace(mT, ""),
                Ts = fs.codePointAt(0),
                ws = Ts >= iT[0] && Ts <= iT[1],
                Ds = 2 === fs.length && fs[0] === fs[1];
              return ws || Ds || Qs
            }(Ks),
            es = tf(Os, As),
            ns = es;
          if (Ms) {
            var Ns = function(ss) {
              var Qs = kf[ss],
                fs = tf("fas", ss);
              return Qs || (fs ? {
                prefix: "fas",
                iconName: fs
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(As);
            Ns.iconName && Ns.prefix && (es = Ns.iconName, Os = Ns.prefix)
          }
          if (!es || ys || Ds && Ds.getAttribute(NQ) === Os && Ds.getAttribute(cQ) === ns) Ts();
          else {
            ss.setAttribute(fs, ns), Ds && ss.removeChild(Ds);
            var cs = {
                iconName: null,
                prefix: null,
                transform: WQ,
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
              Gs = cs.extra;
            Gs.attributes[nQ] = Qs, FT(es, Os).then((function(ws) {
              var Ds = TT(Fs(Fs({}, cs), {}, {
                  icons: {
                    main: ws,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Os,
                  iconName: ns,
                  extra: Gs,
                  watchable: !0
                })),
                Ks = ks.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Qs ? ss.insertBefore(Ks, ss.firstChild) : ss.appendChild(Ks), Ks.outerHTML = Ds.map((function(ss) {
                return Uf(ss)
              })).join("\n"), ss.removeAttribute(fs), Ts()
            })).catch(ws)
          }
        } else Ts()
      }))
    }

    function gT(ss) {
      return Promise.all([YT(ss, "::before"), YT(ss, "::after")])
    }

    function bT(ss) {
      return ss.parentNode !== document.head && !~jQ.indexOf(ss.tagName.toUpperCase()) && !ss.getAttribute(nQ) && (!ss.parentNode || "svg" !== ss.parentNode.tagName)
    }
    var WT = function(ss) {
        return !!ss && CQ.some((function(Qs) {
          return ss.includes(Qs)
        }))
      },
      XT = function(ss) {
        if (!ss) return [];
        var Qs = new Set,
          fs = ss.split(/,(?![^()]*\))/).map((function(ss) {
            return ss.trim()
          }));
        fs = fs.flatMap((function(ss) {
          return ss.includes("(") ? ss : ss.split(",").map((function(ss) {
            return ss.trim()
          }))
        }));
        var Ts, ws = Ds(fs);
        try {
          for (ws.s(); !(Ts = ws.n()).done;) {
            var Ks = Ts.value;
            if (WT(Ks)) {
              var ls = CQ.reduce((function(ss, Qs) {
                return ss.replace(Qs, "")
              }), Ks);
              "" !== ls && "*" !== ls && Qs.add(ls)
            }
          }
        } catch (Fs) {
          ws.e(Fs)
        } finally {
          ws.f()
        }
        return Qs
      };

    function RT(ss) {
      if (Ls) {
        var Qs;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Qs = ss;
        else if (YQ.searchPseudoElementsFullScan) Qs = ss.querySelectorAll("*");
        else {
          var fs, Ts = new Set,
            ws = Ds(document.styleSheets);
          try {
            for (ws.s(); !(fs = ws.n()).done;) {
              var Ks = fs.value;
              try {
                var ls, Fs = Ds(Ks.cssRules);
                try {
                  for (Fs.s(); !(ls = Fs.n()).done;) {
                    var vs, Us = ls.value,
                      Hs = Ds(XT(Us.selectorText));
                    try {
                      for (Hs.s(); !(vs = Hs.n()).done;) {
                        var as = vs.value;
                        Ts.add(as)
                      }
                    } catch (Os) {
                      Hs.e(Os)
                    } finally {
                      Hs.f()
                    }
                  }
                } catch (Os) {
                  Fs.e(Os)
                } finally {
                  Fs.f()
                }
              } catch (As) {
                YQ.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Ks.href, " (").concat(As.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Os) {
            ws.e(Os)
          } finally {
            ws.f()
          }
          if (!Ts.size) return;
          var Bs = Array.from(Ts).join(", ");
          try {
            Qs = ss.querySelectorAll(Bs)
          } catch (Ms) {}
        }
        return new Promise((function(ss, fs) {
          var Ts = RQ(Qs).filter(bT).map(gT),
            ws = BT("searchPseudoElements");
          jT(), Promise.all(Ts).then((function() {
            ws(), CT(), ss()
          })).catch((function() {
            ws(), CT(), fs()
          }))
        }))
      }
    }
    var PT = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ss) {
              return ss.pseudoElementsCallback = RT, ss
            }
          }
        },
        provides: function(ss) {
          ss.pseudoElements2svg = function(ss) {
            var Qs = ss.node,
              fs = void 0 === Qs ? ks : Qs;
            YQ.searchPseudoElements && RT(fs)
          }
        }
      },
      oT = !1,
      ST = function(ss) {
        return ss.toLowerCase().split(" ").reduce((function(ss, Qs) {
          var fs = Qs.toLowerCase().split("-"),
            Ts = fs[0],
            ws = fs.slice(1).join("-");
          if (Ts && "h" === ws) return ss.flipX = !0, ss;
          if (Ts && "v" === ws) return ss.flipY = !0, ss;
          if (ws = parseFloat(ws), isNaN(ws)) return ss;
          switch (Ts) {
            case "grow":
              ss.size = ss.size + ws;
              break;
            case "shrink":
              ss.size = ss.size - ws;
              break;
            case "left":
              ss.x = ss.x - ws;
              break;
            case "right":
              ss.x = ss.x + ws;
              break;
            case "up":
              ss.y = ss.y - ws;
              break;
            case "down":
              ss.y = ss.y + ws;
              break;
            case "rotate":
              ss.rotate = ss.rotate + ws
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
      sw = {
        mixout: function() {
          return {
            parse: {
              transform: function(ss) {
                return ST(ss)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ss, Qs) {
              var fs = Qs.getAttribute("data-fa-transform");
              return fs && (ss.transform = ST(fs)), ss
            }
          }
        },
        provides: function(ss) {
          ss.generateAbstractTransformGrouping = function(ss) {
            var Qs = ss.main,
              fs = ss.transform,
              Ts = ss.containerWidth,
              ws = ss.iconWidth,
              Ds = {
                transform: "translate(".concat(Ts / 2, " 256)")
              },
              Ks = "translate(".concat(32 * fs.x, ", ").concat(32 * fs.y, ") "),
              ls = "scale(".concat(fs.size / 16 * (fs.flipX ? -1 : 1), ", ").concat(fs.size / 16 * (fs.flipY ? -1 : 1), ") "),
              vs = "rotate(".concat(fs.rotate, " 0 0)"),
              Us = {
                outer: Ds,
                inner: {
                  transform: "".concat(Ks, " ").concat(ls, " ").concat(vs)
                },
                path: {
                  transform: "translate(".concat(ws / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Fs({}, Us.outer),
              children: [{
                tag: "g",
                attributes: Fs({}, Us.inner),
                children: [{
                  tag: Qs.icon.tag,
                  children: Qs.icon.children,
                  attributes: Fs(Fs({}, Qs.icon.attributes), Us.path)
                }]
              }]
            }
          }
        }
      },
      Qw = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function fw(ss) {
      var Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ss.attributes && (ss.attributes.fill || Qs) && (ss.attributes.fill = "black"), ss
    }
    var Tw = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ss, Qs) {
              var fs = Qs.getAttribute("data-fa-mask"),
                Ts = fs ? qf(fs.split(" ").map((function(ss) {
                  return ss.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Ts.prefix || (Ts.prefix = uf()), ss.mask = Ts, ss.maskId = Qs.getAttribute("data-fa-mask-id"), ss
            }
          }
        },
        provides: function(ss) {
          ss.generateAbstractMask = function(ss) {
            var Qs, fs = ss.children,
              Ts = ss.attributes,
              ws = ss.main,
              Ds = ss.mask,
              Ks = ss.maskId,
              ls = ss.transform,
              vs = ws.width,
              Us = ws.icon,
              Hs = Ds.width,
              as = Ds.icon,
              Bs = function(ss) {
                var Qs = ss.transform,
                  fs = ss.containerWidth,
                  Ts = ss.iconWidth,
                  ws = {
                    transform: "translate(".concat(fs / 2, " 256)")
                  },
                  Ds = "translate(".concat(32 * Qs.x, ", ").concat(32 * Qs.y, ") "),
                  Ks = "scale(".concat(Qs.size / 16 * (Qs.flipX ? -1 : 1), ", ").concat(Qs.size / 16 * (Qs.flipY ? -1 : 1), ") "),
                  ls = "rotate(".concat(Qs.rotate, " 0 0)");
                return {
                  outer: ws,
                  inner: {
                    transform: "".concat(Ds, " ").concat(Ks, " ").concat(ls)
                  },
                  path: {
                    transform: "translate(".concat(Ts / 2 * -1, " -256)")
                  }
                }
              }({
                transform: ls,
                containerWidth: Hs,
                iconWidth: vs
              }),
              Os = {
                tag: "rect",
                attributes: Fs(Fs({}, Qw), {}, {
                  fill: "white"
                })
              },
              As = Us.children ? {
                children: Us.children.map(fw)
              } : {},
              Ms = {
                tag: "g",
                attributes: Fs({}, Bs.inner),
                children: [fw(Fs({
                  tag: Us.tag,
                  attributes: Fs(Fs({}, Us.attributes), Bs.path)
                }, As))]
              },
              ys = {
                tag: "g",
                attributes: Fs({}, Bs.outer),
                children: [Ms]
              },
              es = "mask-".concat(Ks || XQ()),
              ns = "clip-".concat(Ks || XQ()),
              Ns = {
                tag: "mask",
                attributes: Fs(Fs({}, Qw), {}, {
                  id: es,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Os, ys]
              },
              cs = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: ns
                  },
                  children: (Qs = as, "g" === Qs.tag ? Qs.children : [Qs])
                }, Ns]
              };
            return fs.push(cs, {
              tag: "rect",
              attributes: Fs({
                fill: "currentColor",
                "clip-path": "url(#".concat(ns, ")"),
                mask: "url(#".concat(es, ")")
              }, Qw)
            }), {
              children: fs,
              attributes: Ts
            }
          }
        }
      },
      ww = {
        provides: function(ss) {
          var Qs = !1;
          Cs.matchMedia && (Qs = Cs.matchMedia("(prefers-reduced-motion: reduce)").matches), ss.missingIconAbstract = function() {
            var ss = [],
              fs = {
                fill: "currentColor"
              },
              Ts = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ss.push({
              tag: "path",
              attributes: Fs(Fs({}, fs), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var ws = Fs(Fs({}, Ts), {}, {
                attributeName: "opacity"
              }),
              Ds = {
                tag: "circle",
                attributes: Fs(Fs({}, fs), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Qs || Ds.children.push({
              tag: "animate",
              attributes: Fs(Fs({}, Ts), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Fs(Fs({}, ws), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ss.push(Ds), ss.push({
              tag: "path",
              attributes: Fs(Fs({}, fs), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Qs ? [] : [{
                tag: "animate",
                attributes: Fs(Fs({}, ws), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Qs || ss.push({
              tag: "path",
              attributes: Fs(Fs({}, fs), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Fs(Fs({}, ws), {}, {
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
    ! function(ss, Qs) {
      var fs = Qs.mixoutsTo;
      zf = ss, Yf = {}, Object.keys(gf).forEach((function(ss) {
        -1 === bf.indexOf(ss) && delete gf[ss]
      })), zf.forEach((function(ss) {
        var Qs = ss.mixout ? ss.mixout() : {};
        if (Object.keys(Qs).forEach((function(ss) {
            "function" === typeof Qs[ss] && (fs[ss] = Qs[ss]), "object" === as(Qs[ss]) && Object.keys(Qs[ss]).forEach((function(Ts) {
              fs[ss] || (fs[ss] = {}), fs[ss][Ts] = Qs[ss][Ts]
            }))
          })), ss.hooks) {
          var Ts = ss.hooks();
          Object.keys(Ts).forEach((function(ss) {
            Yf[ss] || (Yf[ss] = []), Yf[ss].push(Ts[ss])
          }))
        }
        ss.provides && ss.provides(gf)
      }))
    }([wf, IT, pT, xT, qT, PT, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              jT(), oT = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            hT(Wf("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            kT && kT.disconnect()
          },
          watch: function(ss) {
            var Qs = ss.observeMutationsRoot;
            oT ? CT() : hT(Wf("mutationObserverCallbacks", {
              observeMutationsRoot: Qs
            }))
          }
        }
      }
    }, sw, Tw, ww, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ss, Qs) {
            var fs = Qs.getAttribute("data-fa-symbol"),
              Ts = null !== fs && ("" === fs || fs);
            return ss.symbol = Ts, ss
          }
        }
      }
    }], {
      mixoutsTo: sT
    });
    var Dw = sT.noAuto,
      Kw = sT.config,
      lw = sT.library,
      Fw = sT.dom,
      vw = sT.parse,
      Uw = sT.findIconDefinition,
      Hw = sT.toHtml,
      aw = sT.icon,
      Bw = sT.layer,
      Ow = sT.text,
      Aw = sT.counter
  },
  7930: ss => {
    ss.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);