/*! For license information please see d74n7s.fa-renderer.128d3e9c.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  8542: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      FontAwesomeIcon: () => Ss
    });
    var fs = xs(8536),
      Bs = xs(6768),
      Gs = xs.n(Bs),
      Ys = xs(66);

    function Xs(ss, ds) {
      (null == ds || ds > ss.length) && (ds = ss.length);
      for (var xs = 0, fs = Array(ds); xs < ds; xs++) fs[xs] = ss[xs];
      return fs
    }

    function rs(ss, ds, xs) {
      return (ds = function(ss) {
        var ds = function(ss, ds) {
          if ("object" != typeof ss || !ss) return ss;
          var xs = ss[Symbol.toPrimitive];
          if (void 0 !== xs) {
            var fs = xs.call(ss, ds || "default");
            if ("object" != typeof fs) return fs;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ds ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == typeof ds ? ds : ds + ""
      }(ds)) in ss ? Object.defineProperty(ss, ds, {
        value: xs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ds] = xs, ss
    }

    function Es(ss, ds) {
      var xs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var fs = Object.getOwnPropertySymbols(ss);
        ds && (fs = fs.filter((function(ds) {
          return Object.getOwnPropertyDescriptor(ss, ds).enumerable
        }))), xs.push.apply(xs, fs)
      }
      return xs
    }

    function qs(ss) {
      for (var ds = 1; ds < arguments.length; ds++) {
        var xs = null != arguments[ds] ? arguments[ds] : {};
        ds % 2 ? Es(Object(xs), !0).forEach((function(ds) {
          rs(ss, ds, xs[ds])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(xs)) : Es(Object(xs)).forEach((function(ds) {
          Object.defineProperty(ss, ds, Object.getOwnPropertyDescriptor(xs, ds))
        }))
      }
      return ss
    }

    function Ns(ss, ds) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ds) {
        var xs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != xs) {
          var fs, Bs, Gs, Ys, Xs = [],
            rs = !0,
            Es = !1;
          try {
            if (Gs = (xs = xs.call(ss)).next, 0 === ds) {
              if (Object(xs) !== xs) return;
              rs = !1
            } else
              for (; !(rs = (fs = Gs.call(xs)).done) && (Xs.push(fs.value), Xs.length !== ds); rs = !0);
          } catch (ss) {
            Es = !0, Bs = ss
          } finally {
            try {
              if (!rs && null != xs.return && (Ys = xs.return(), Object(Ys) !== Ys)) return
            } finally {
              if (Es) throw Bs
            }
          }
          return Xs
        }
      }(ss, ds) || Ls(ss, ds) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ks(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Xs(ss)
      }(ss) || function(ss) {
        if ("undefined" != typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || Ls(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ws(ss) {
      return ws = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ws(ss)
    }

    function Ls(ss, ds) {
      if (ss) {
        if ("string" == typeof ss) return Xs(ss, ds);
        var xs = {}.toString.call(ss).slice(8, -1);
        return "Object" === xs && ss.constructor && (xs = ss.constructor.name), "Map" === xs || "Set" === xs ? Array.from(ss) : "Arguments" === xs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xs) ? Xs(ss, ds) : void 0
      }
    }
    var Vs;
    try {
      var Fs = xs(8544);
      Vs = Fs.version
    } catch (Ws) {
      Vs = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function is(ss) {
      var ds = ss.beat,
        xs = ss.fade,
        fs = ss.beatFade,
        Bs = ss.bounce,
        Gs = ss.shake,
        Ys = ss.flash,
        Xs = ss.spin,
        Es = ss.spinPulse,
        qs = ss.spinReverse,
        Ks = ss.pulse,
        ws = ss.fixedWidth,
        Ls = ss.inverse,
        Fs = ss.border,
        is = ss.listItem,
        Os = ss.flip,
        ps = ss.size,
        us = ss.rotation,
        gs = ss.pull,
        es = ss.swapOpacity,
        Rs = ss.rotateBy,
        Ss = ss.widthAuto,
        bs = function(ss, ds) {
          for (var xs = Ns(ss.split("-"), 2), fs = xs[0], Bs = xs[1], Gs = Ns(ds.split("-"), 2), Ys = Gs[0], Xs = Gs[1], rs = fs.split("."), Es = Ys.split("."), qs = 0; qs < Math.max(rs.length, Es.length); qs++) {
            var Ks = rs[qs] || "0",
              ws = Es[qs] || "0",
              Ls = parseInt(Ks, 10),
              Vs = parseInt(ws, 10);
            if (Ls !== Vs) return Ls > Vs
          }
          for (var Fs = 0; Fs < Math.max(rs.length, Es.length); Fs++) {
            var is = rs[Fs] || "0",
              Os = Es[Fs] || "0";
            if (is !== Os && is.length !== Os.length) return is.length < Os.length
          }
          return !(Bs && !Xs)
        }(Vs, "7.0.0"),
        Ws = rs(rs(rs(rs(rs(rs({
          "fa-beat": ds,
          "fa-fade": xs,
          "fa-beat-fade": fs,
          "fa-bounce": Bs,
          "fa-shake": Gs,
          "fa-flash": Ys,
          "fa-spin": Xs,
          "fa-spin-reverse": qs,
          "fa-spin-pulse": Es,
          "fa-pulse": Ks,
          "fa-fw": ws,
          "fa-inverse": Ls,
          "fa-border": Fs,
          "fa-li": is,
          "fa-flip": !0 === Os,
          "fa-flip-horizontal": "horizontal" === Os || "both" === Os,
          "fa-flip-vertical": "vertical" === Os || "both" === Os
        }, "fa-".concat(ps), "undefined" !== typeof ps && null !== ps), "fa-rotate-".concat(us), "undefined" !== typeof us && null !== us && 0 !== us), "fa-pull-".concat(gs), "undefined" !== typeof gs && null !== gs), "fa-swap-opacity", es), "fa-rotate-by", bs && Rs), "fa-width-auto", bs && Ss);
      return Object.keys(Ws).map((function(ss) {
        return Ws[ss] ? ss : null
      })).filter((function(ss) {
        return ss
      }))
    }

    function Os(ss) {
      return ds = ss, (ds -= 0) === ds ? ss : (ss = ss.replace(/[\-_\s]+(.)?/g, (function(ss, ds) {
        return ds ? ds.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ss.substr(1);
      var ds
    }
    var ps = ["style"];
    var us = !1;
    try {
      us = !0
    } catch (Ws) {}

    function gs(ss) {
      return ss && "object" === ws(ss) && ss.prefix && ss.iconName && ss.icon ? ss : fs.parse.icon ? fs.parse.icon(ss) : null === ss ? null : ss && "object" === ws(ss) && ss.prefix && ss.iconName ? ss : Array.isArray(ss) && 2 === ss.length ? {
        prefix: ss[0],
        iconName: ss[1]
      } : "string" === typeof ss ? {
        prefix: "fas",
        iconName: ss
      } : void 0
    }

    function es(ss, ds) {
      return Array.isArray(ds) && ds.length > 0 || !Array.isArray(ds) && ds ? rs({}, ss, ds) : {}
    }
    var Rs = {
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
      Ss = Ys.forwardRef((function(ss, ds) {
        var xs = qs(qs({}, Rs), ss),
          Bs = xs.icon,
          Gs = xs.mask,
          Ys = xs.symbol,
          Xs = xs.className,
          rs = xs.title,
          Es = xs.titleId,
          Ns = xs.maskId,
          ws = gs(Bs),
          Ls = es("classes", [].concat(Ks(is(xs)), Ks((Xs || "").split(" ")))),
          Vs = es("transform", "string" === typeof xs.transform ? fs.parse.transform(xs.transform) : xs.transform),
          Fs = es("mask", gs(Gs)),
          Os = (0, fs.icon)(ws, qs(qs(qs(qs({}, Ls), Vs), Fs), {}, {
            symbol: Ys,
            title: rs,
            titleId: Es,
            maskId: Ns
          }));
        if (!Os) return function() {
          var ss;
          !us && console && "function" === typeof console.error && (ss = console).error.apply(ss, arguments)
        }("Could not find icon", ws), null;
        var ps = Os.abstract,
          Ss = {
            ref: ds
          };
        return Object.keys(xs).forEach((function(ss) {
          Rs.hasOwnProperty(ss) || (Ss[ss] = xs[ss])
        })), bs(ps[0], Ss)
      }));
    Ss.displayName = "FontAwesomeIcon", Ss.propTypes = {
      beat: Gs().bool,
      border: Gs().bool,
      beatFade: Gs().bool,
      bounce: Gs().bool,
      className: Gs().string,
      fade: Gs().bool,
      flash: Gs().bool,
      mask: Gs().oneOfType([Gs().object, Gs().array, Gs().string]),
      maskId: Gs().string,
      fixedWidth: Gs().bool,
      inverse: Gs().bool,
      flip: Gs().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Gs().oneOfType([Gs().object, Gs().array, Gs().string]),
      listItem: Gs().bool,
      pull: Gs().oneOf(["right", "left"]),
      pulse: Gs().bool,
      rotation: Gs().oneOf([0, 90, 180, 270]),
      rotateBy: Gs().bool,
      shake: Gs().bool,
      size: Gs().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Gs().bool,
      spinPulse: Gs().bool,
      spinReverse: Gs().bool,
      symbol: Gs().oneOfType([Gs().bool, Gs().string]),
      title: Gs().string,
      titleId: Gs().string,
      transform: Gs().oneOfType([Gs().string, Gs().object]),
      swapOpacity: Gs().bool,
      widthAuto: Gs().bool
    };
    var bs = function ss(ds, xs) {
      var fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof xs) return xs;
      var Bs = (xs.children || []).map((function(xs) {
          return ss(ds, xs)
        })),
        Gs = Object.keys(xs.attributes || {}).reduce((function(ss, ds) {
          var fs = xs.attributes[ds];
          switch (ds) {
            case "class":
              ss.attrs.className = fs, delete xs.attributes.class;
              break;
            case "style":
              ss.attrs.style = fs.split(";").map((function(ss) {
                return ss.trim()
              })).filter((function(ss) {
                return ss
              })).reduce((function(ss, ds) {
                var xs, fs = ds.indexOf(":"),
                  Bs = Os(ds.slice(0, fs)),
                  Gs = ds.slice(fs + 1).trim();
                return Bs.startsWith("webkit") ? ss[(xs = Bs, xs.charAt(0).toUpperCase() + xs.slice(1))] = Gs : ss[Bs] = Gs, ss
              }), {});
              break;
            default:
              0 === ds.indexOf("aria-") || 0 === ds.indexOf("data-") ? ss.attrs[ds.toLowerCase()] = fs : ss.attrs[Os(ds)] = fs
          }
          return ss
        }), {
          attrs: {}
        }),
        Ys = fs.style,
        Xs = void 0 === Ys ? {} : Ys,
        rs = function(ss, ds) {
          if (null == ss) return {};
          var xs, fs, Bs = function(ss, ds) {
            if (null == ss) return {};
            var xs = {};
            for (var fs in ss)
              if ({}.hasOwnProperty.call(ss, fs)) {
                if (-1 !== ds.indexOf(fs)) continue;
                xs[fs] = ss[fs]
              } return xs
          }(ss, ds);
          if (Object.getOwnPropertySymbols) {
            var Gs = Object.getOwnPropertySymbols(ss);
            for (fs = 0; fs < Gs.length; fs++) xs = Gs[fs], -1 === ds.indexOf(xs) && {}.propertyIsEnumerable.call(ss, xs) && (Bs[xs] = ss[xs])
          }
          return Bs
        }(fs, ps);
      return Gs.attrs.style = qs(qs({}, Gs.attrs.style), Xs), ds.apply(void 0, [xs.tag, qs(qs({}, Gs.attrs), rs)].concat(Ks(Bs)))
    }.bind(null, Ys.createElement)
  },
  6770: (ss, ds, xs) => {
    var fs = xs(6778);

    function Bs() {}

    function Gs() {}
    Gs.resetWarningCache = Bs, ss.exports = function() {
      function ss(ss, ds, xs, Bs, Gs, Ys) {
        if (Ys !== fs) {
          var Xs = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Xs.name = "Invariant Violation", Xs
        }
      }

      function ds() {
        return ss
      }
      ss.isRequired = ss;
      var xs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: ds,
        element: ss,
        elementType: ss,
        instanceOf: ds,
        node: ss,
        objectOf: ds,
        oneOf: ds,
        oneOfType: ds,
        shape: ds,
        exact: ds,
        checkPropTypes: Gs,
        resetWarningCache: Bs
      };
      return xs.PropTypes = xs, xs
    }
  },
  6768: (ss, ds, xs) => {
    ss.exports = xs(6770)()
  },
  6778: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8536: (ss, ds, xs) => {
    function fs(ss, ds) {
      (null == ds || ds > ss.length) && (ds = ss.length);
      for (var xs = 0, fs = Array(ds); xs < ds; xs++) fs[xs] = ss[xs];
      return fs
    }

    function Bs(ss, ds) {
      for (var xs = 0; xs < ds.length; xs++) {
        var fs = ds[xs];
        fs.enumerable = fs.enumerable || !1, fs.configurable = !0, "value" in fs && (fs.writable = !0), Object.defineProperty(ss, Ns(fs.key), fs)
      }
    }

    function Gs(ss, ds) {
      var xs = "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
      if (!xs) {
        if (Array.isArray(ss) || (xs = ws(ss)) || ds && ss && "number" == typeof ss.length) {
          xs && (ss = xs);
          var fs = 0,
            Bs = function() {};
          return {
            s: Bs,
            n: function() {
              return fs >= ss.length ? {
                done: !0
              } : {
                done: !1,
                value: ss[fs++]
              }
            },
            e: function(ss) {
              throw ss
            },
            f: Bs
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Gs, Ys = !0,
        Xs = !1;
      return {
        s: function() {
          xs = xs.call(ss)
        },
        n: function() {
          var ss = xs.next();
          return Ys = ss.done, ss
        },
        e: function(ss) {
          Xs = !0, Gs = ss
        },
        f: function() {
          try {
            Ys || null == xs.return || xs.return()
          } finally {
            if (Xs) throw Gs
          }
        }
      }
    }

    function Ys(ss, ds, xs) {
      return (ds = Ns(ds)) in ss ? Object.defineProperty(ss, ds, {
        value: xs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ds] = xs, ss
    }

    function Xs(ss, ds) {
      var xs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var fs = Object.getOwnPropertySymbols(ss);
        ds && (fs = fs.filter((function(ds) {
          return Object.getOwnPropertyDescriptor(ss, ds).enumerable
        }))), xs.push.apply(xs, fs)
      }
      return xs
    }

    function rs(ss) {
      for (var ds = 1; ds < arguments.length; ds++) {
        var xs = null != arguments[ds] ? arguments[ds] : {};
        ds % 2 ? Xs(Object(xs), !0).forEach((function(ds) {
          Ys(ss, ds, xs[ds])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(xs)) : Xs(Object(xs)).forEach((function(ds) {
          Object.defineProperty(ss, ds, Object.getOwnPropertyDescriptor(xs, ds))
        }))
      }
      return ss
    }

    function Es(ss, ds) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ds) {
        var xs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != xs) {
          var fs, Bs, Gs, Ys, Xs = [],
            rs = !0,
            Es = !1;
          try {
            if (Gs = (xs = xs.call(ss)).next, 0 === ds) {
              if (Object(xs) !== xs) return;
              rs = !1
            } else
              for (; !(rs = (fs = Gs.call(xs)).done) && (Xs.push(fs.value), Xs.length !== ds); rs = !0);
          } catch (ss) {
            Es = !0, Bs = ss
          } finally {
            try {
              if (!rs && null != xs.return && (Ys = xs.return(), Object(Ys) !== Ys)) return
            } finally {
              if (Es) throw Bs
            }
          }
          return Xs
        }
      }(ss, ds) || ws(ss, ds) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qs(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return fs(ss)
      }(ss) || function(ss) {
        if ("undefined" != typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || ws(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ns(ss) {
      var ds = function(ss, ds) {
        if ("object" != typeof ss || !ss) return ss;
        var xs = ss[Symbol.toPrimitive];
        if (void 0 !== xs) {
          var fs = xs.call(ss, ds || "default");
          if ("object" != typeof fs) return fs;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ds ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == typeof ds ? ds : ds + ""
    }

    function Ks(ss) {
      return Ks = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ks(ss)
    }

    function ws(ss, ds) {
      if (ss) {
        if ("string" == typeof ss) return fs(ss, ds);
        var xs = {}.toString.call(ss).slice(8, -1);
        return "Object" === xs && ss.constructor && (xs = ss.constructor.name), "Map" === xs || "Set" === xs ? Array.from(ss) : "Arguments" === xs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xs) ? fs(ss, ds) : void 0
      }
    }
    xs.r(ds), xs.d(ds, {
      api: () => sx,
      config: () => Bf,
      counter: () => wf,
      dom: () => Yf,
      findIconDefinition: () => rf,
      icon: () => qf,
      layer: () => Nf,
      library: () => Gf,
      noAuto: () => Jf,
      parse: () => Xf,
      text: () => Kf,
      toHtml: () => Ef
    });
    var Ls = function() {},
      Vs = {},
      Fs = {},
      is = null,
      Os = {
        mark: Ls,
        measure: Ls
      };
    try {
      "undefined" !== typeof window && (Vs = window), "undefined" !== typeof document && (Fs = document), "undefined" !== typeof MutationObserver && (is = MutationObserver), "undefined" !== typeof performance && (Os = performance)
    } catch (Qs) {}
    var ps, us, gs = (Vs.navigator || {}).userAgent,
      es = void 0 === gs ? "" : gs,
      Rs = Vs,
      Ss = Fs,
      bs = is,
      Ws = Os,
      cs = (Rs.document, !!Ss.documentElement && !!Ss.head && "function" === typeof Ss.addEventListener && "function" === typeof Ss.createElement),
      Hs = ~es.indexOf("MSIE") || ~es.indexOf("Trident/"),
      vs = {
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
      Us = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Ts = "classic",
      ys = "duotone",
      Zs = "sharp",
      Cs = "sharp-duotone",
      As = "chisel",
      zs = "etch",
      as = "graphite",
      ls = "jelly",
      os = "jelly-duo",
      ms = "jelly-fill",
      Is = "notdog",
      Qs = "notdog-duo",
      ks = "slab",
      Ps = "slab-press",
      ns = "thumbprint",
      Ms = "utility",
      ts = "utility-duo",
      hs = "utility-fill",
      Ds = "whiteboard",
      sj = [Ts, ys, Zs, Cs, As, zs, as, ls, os, ms, Is, Qs, ks, Ps, ns, Ms, ts, hs, Ds],
      jj = (Ys(Ys(Ys(Ys(Ys(Ys(Ys(Ys(Ys(Ys(ps = {}, Ts, "Classic"), ys, "Duotone"), Zs, "Sharp"), Cs, "Sharp Duotone"), As, "Chisel"), zs, "Etch"), as, "Graphite"), ls, "Jelly"), os, "Jelly Duo"), ms, "Jelly Fill"), Ys(Ys(Ys(Ys(Ys(Ys(Ys(Ys(Ys(ps, Is, "Notdog"), Qs, "Notdog Duo"), ks, "Slab"), Ps, "Slab Press"), ns, "Thumbprint"), Ms, "Utility"), ts, "Utility Duo"), hs, "Utility Fill"), Ds, "Whiteboard"), new Map([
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
      dj = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      xj = {
        fak: "kit",
        "fa-kit": "kit"
      },
      fj = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Jj = (Ys(Ys({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Bj = {
        "kit-duotone": "fakd"
      },
      Gj = "duotone-group",
      Yj = "swap-opacity",
      Xj = "primary",
      rj = "secondary",
      Ej = (Ys(Ys(Ys(Ys(Ys(Ys(Ys(Ys(Ys(Ys(us = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Ys(Ys(Ys(Ys(Ys(Ys(Ys(Ys(Ys(us, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Ys(Ys({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      qj = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      Nj = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      Kj = Nj.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      wj = [].concat(qs(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Gj, Yj, Xj, rj]).concat(Nj.map((function(ss) {
        return "".concat(ss, "x")
      }))).concat(Kj.map((function(ss) {
        return "w-".concat(ss)
      }))),
      Lj = "___FONT_AWESOME___",
      Vj = "svg-inline--fa",
      Fj = "data-fa-i2svg",
      ij = "data-fa-pseudo-element",
      Oj = "data-prefix",
      pj = "data-icon",
      uj = "fontawesome-i2svg",
      gj = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      ej = ["::before", "::after", ":before", ":after"],
      Rj = function() {
        try {
          return !0
        } catch (ss) {
          return !1
        }
      }();

    function Sj(ss) {
      return new Proxy(ss, {
        get: function(ss, ds) {
          return ds in ss ? ss[ds] : ss[Ts]
        }
      })
    }
    var bj = rs({}, vs);
    bj[Ts] = rs(rs(rs(rs({}, {
      "fa-duotone": "duotone"
    }), vs[Ts]), xj), fj);
    var Wj = Sj(bj),
      cj = rs({}, {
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
    cj[Ts] = rs(rs(rs(rs({}, {
      duotone: "fad"
    }), cj[Ts]), Jj), Bj);
    var Hj = Sj(cj),
      vj = rs({}, Ej);
    vj[Ts] = rs(rs({}, vj[Ts]), {
      fak: "fa-kit"
    });
    var Uj = Sj(vj),
      Tj = rs({}, {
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
    Tj[Ts] = rs(rs({}, Tj[Ts]), {
      "fa-kit": "fak"
    });
    Sj(Tj);
    var yj = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      Zj = "fa-layers-text",
      Cj = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Aj = (Sj(rs({}, {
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
      zj = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      aj = [].concat(qs(["kit"]), qs(wj)),
      lj = Rs.FontAwesomeConfig || {};
    if (Ss && "function" === typeof Ss.querySelector) {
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
        var ds = Es(ss, 2),
          xs = ds[0],
          fs = ds[1],
          Bs = function(ss) {
            return "" === ss || "false" !== ss && ("true" === ss || ss)
          }(function(ss) {
            var ds = Ss.querySelector("script[" + ss + "]");
            if (ds) return ds.getAttribute(ss)
          }(xs));
        void 0 !== Bs && null !== Bs && (lj[fs] = Bs)
      }))
    }
    var oj = {
      styleDefault: "solid",
      familyDefault: Ts,
      cssPrefix: "fa",
      replacementClass: Vj,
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
    lj.familyPrefix && (lj.cssPrefix = lj.familyPrefix);
    var mj = rs(rs({}, oj), lj);
    mj.autoReplaceSvg || (mj.observeMutations = !1);
    var Ij = {};
    Object.keys(oj).forEach((function(ss) {
      Object.defineProperty(Ij, ss, {
        enumerable: !0,
        set: function(ds) {
          mj[ss] = ds, Qj.forEach((function(ss) {
            return ss(Ij)
          }))
        },
        get: function() {
          return mj[ss]
        }
      })
    })), Object.defineProperty(Ij, "familyPrefix", {
      enumerable: !0,
      set: function(ss) {
        mj.cssPrefix = ss, Qj.forEach((function(ss) {
          return ss(Ij)
        }))
      },
      get: function() {
        return mj.cssPrefix
      }
    }), Rs.FontAwesomeConfig = Ij;
    var Qj = [];
    var kj = 16,
      Pj = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function nj() {
      for (var ss = 12, ds = ""; ss-- > 0;) ds += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return ds
    }

    function Mj(ss) {
      for (var ds = [], xs = (ss || []).length >>> 0; xs--;) ds[xs] = ss[xs];
      return ds
    }

    function tj(ss) {
      return ss.classList ? Mj(ss.classList) : (ss.getAttribute("class") || "").split(" ").filter((function(ss) {
        return ss
      }))
    }

    function hj(ss) {
      return "".concat(ss).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Dj(ss) {
      return Object.keys(ss || {}).reduce((function(ds, xs) {
        return ds + "".concat(xs, ": ").concat(ss[xs].trim(), ";")
      }), "")
    }

    function sd(ss) {
      return ss.size !== Pj.size || ss.x !== Pj.x || ss.y !== Pj.y || ss.rotate !== Pj.rotate || ss.flipX || ss.flipY
    }

    function jd() {
      var ss = "fa",
        ds = Vj,
        xs = Ij.cssPrefix,
        fs = Ij.replacementClass,
        Bs = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (xs !== ss || fs !== ds) {
        var Gs = new RegExp("\\.".concat(ss, "\\-"), "g"),
          Ys = new RegExp("\\--".concat(ss, "\\-"), "g"),
          Xs = new RegExp("\\.".concat(ds), "g");
        Bs = Bs.replace(Gs, ".".concat(xs, "-")).replace(Ys, "--".concat(xs, "-")).replace(Xs, ".".concat(fs))
      }
      return Bs
    }
    var dd = !1;

    function xd() {
      Ij.autoAddCss && !dd && (! function(ss) {
        if (ss && cs) {
          var ds = Ss.createElement("style");
          ds.setAttribute("type", "text/css"), ds.innerHTML = ss;
          for (var xs = Ss.head.childNodes, fs = null, Bs = xs.length - 1; Bs > -1; Bs--) {
            var Gs = xs[Bs],
              Ys = (Gs.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Ys) > -1 && (fs = Gs)
          }
          Ss.head.insertBefore(ds, fs)
        }
      }(jd()), dd = !0)
    }
    var fd = {
        mixout: function() {
          return {
            dom: {
              css: jd,
              insertCss: xd
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              xd()
            },
            beforeI2svg: function() {
              xd()
            }
          }
        }
      },
      Jd = Rs || {};
    Jd[Lj] || (Jd[Lj] = {}), Jd[Lj].styles || (Jd[Lj].styles = {}), Jd[Lj].hooks || (Jd[Lj].hooks = {}), Jd[Lj].shims || (Jd[Lj].shims = []);
    var Bd = Jd[Lj],
      Gd = [],
      Yd = function() {
        Ss.removeEventListener("DOMContentLoaded", Yd), Xd = 1, Gd.map((function(ss) {
          return ss()
        }))
      },
      Xd = !1;

    function rd(ss) {
      var ds = ss.tag,
        xs = ss.attributes,
        fs = void 0 === xs ? {} : xs,
        Bs = ss.children,
        Gs = void 0 === Bs ? [] : Bs;
      return "string" === typeof ss ? hj(ss) : "<".concat(ds, " ").concat(function(ss) {
        return Object.keys(ss || {}).reduce((function(ds, xs) {
          return ds + "".concat(xs, '="').concat(hj(ss[xs]), '" ')
        }), "").trim()
      }(fs), ">").concat(Gs.map(rd).join(""), "</").concat(ds, ">")
    }

    function Ed(ss, ds, xs) {
      if (ss && ss[ds] && ss[ds][xs]) return {
        prefix: ds,
        iconName: xs,
        icon: ss[ds][xs]
      }
    }
    cs && ((Xd = (Ss.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Ss.readyState)) || Ss.addEventListener("DOMContentLoaded", Yd));
    var qd = function(ss, ds, xs, fs) {
      var Bs, Gs, Ys, Xs = Object.keys(ss),
        rs = Xs.length,
        Es = void 0 !== fs ? function(ss, ds) {
          return function(xs, fs, Bs, Gs) {
            return ss.call(ds, xs, fs, Bs, Gs)
          }
        }(ds, fs) : ds;
      for (void 0 === xs ? (Bs = 1, Ys = ss[Xs[0]]) : (Bs = 0, Ys = xs); Bs < rs; Bs++) Ys = Es(Ys, ss[Gs = Xs[Bs]], Gs, ss);
      return Ys
    };

    function Nd(ss) {
      return 1 !== qs(ss).length ? null : ss.codePointAt(0).toString(16)
    }

    function Kd(ss) {
      return Object.keys(ss).reduce((function(ds, xs) {
        var fs = ss[xs];
        return !!fs.icon ? ds[fs.iconName] = fs.icon : ds[xs] = fs, ds
      }), {})
    }

    function wd(ss, ds) {
      var xs = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        fs = void 0 !== xs && xs,
        Bs = Kd(ds);
      "function" !== typeof Bd.hooks.addPack || fs ? Bd.styles[ss] = rs(rs({}, Bd.styles[ss] || {}), Bs) : Bd.hooks.addPack(ss, Kd(ds)), "fas" === ss && wd("fa", ds)
    }
    var Ld = Bd.styles,
      Vd = Bd.shims,
      Fd = Object.keys(Uj),
      Od = Fd.reduce((function(ss, ds) {
        return ss[ds] = Object.keys(Uj[ds]), ss
      }), {}),
      pd = null,
      ud = {},
      gd = {},
      ed = {},
      Rd = {},
      Sd = {};

    function bd(ss, ds) {
      var xs, fs = ds.split("-"),
        Bs = fs[0],
        Gs = fs.slice(1).join("-");
      return Bs !== ss || "" === Gs || (xs = Gs, ~aj.indexOf(xs)) ? null : Gs
    }
    var Wd, cd = function() {
      var ss = function(ss) {
        return qd(Ld, (function(ds, xs, fs) {
          return ds[fs] = qd(xs, ss, {}), ds
        }), {})
      };
      ud = ss((function(ss, ds, xs) {
        (ds[3] && (ss[ds[3]] = xs), ds[2]) && ds[2].filter((function(ss) {
          return "number" === typeof ss
        })).forEach((function(ds) {
          ss[ds.toString(16)] = xs
        }));
        return ss
      })), gd = ss((function(ss, ds, xs) {
        (ss[xs] = xs, ds[2]) && ds[2].filter((function(ss) {
          return "string" === typeof ss
        })).forEach((function(ds) {
          ss[ds] = xs
        }));
        return ss
      })), Sd = ss((function(ss, ds, xs) {
        var fs = ds[2];
        return ss[xs] = xs, fs.forEach((function(ds) {
          ss[ds] = xs
        })), ss
      }));
      var ds = "far" in Ld || Ij.autoFetchSvg,
        xs = qd(Vd, (function(ss, xs) {
          var fs = xs[0],
            Bs = xs[1],
            Gs = xs[2];
          return "far" !== Bs || ds || (Bs = "fas"), "string" === typeof fs && (ss.names[fs] = {
            prefix: Bs,
            iconName: Gs
          }), "number" === typeof fs && (ss.unicodes[fs.toString(16)] = {
            prefix: Bs,
            iconName: Gs
          }), ss
        }), {
          names: {},
          unicodes: {}
        });
      ed = xs.names, Rd = xs.unicodes, pd = yd(Ij.styleDefault, {
        family: Ij.familyDefault
      })
    };

    function Hd(ss, ds) {
      return (ud[ss] || {})[ds]
    }

    function vd(ss, ds) {
      return (Sd[ss] || {})[ds]
    }

    function Ud(ss) {
      return ed[ss] || {
        prefix: null,
        iconName: null
      }
    }

    function Td() {
      return pd
    }
    Wd = function(ss) {
      pd = yd(ss.styleDefault, {
        family: Ij.familyDefault
      })
    }, Qj.push(Wd), cd();

    function yd(ss) {
      var ds = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        xs = void 0 === ds ? Ts : ds,
        fs = Wj[xs][ss];
      if (xs === ys && !ss) return "fad";
      var Bs = Hj[xs][ss] || Hj[xs][fs],
        Gs = ss in Bd.styles ? ss : null;
      return Bs || Gs || null
    }

    function Zd(ss) {
      return ss.sort().filter((function(ss, ds, xs) {
        return xs.indexOf(ss) === ds
      }))
    }
    var Cd = qj.concat(dj);

    function Ad(ss) {
      var ds = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        xs = void 0 !== ds && ds,
        fs = null,
        Bs = Zd(ss.filter((function(ss) {
          return Cd.includes(ss)
        }))),
        Gs = Zd(ss.filter((function(ss) {
          return !Cd.includes(ss)
        }))),
        Ys = Es(Bs.filter((function(ss) {
          return fs = ss, !Us.includes(ss)
        })), 1)[0],
        Xs = void 0 === Ys ? null : Ys,
        qs = function(ss) {
          var ds = Ts,
            xs = Fd.reduce((function(ss, ds) {
              return ss[ds] = "".concat(Ij.cssPrefix, "-").concat(ds), ss
            }), {});
          return sj.forEach((function(fs) {
            (ss.includes(xs[fs]) || ss.some((function(ss) {
              return Od[fs].includes(ss)
            }))) && (ds = fs)
          })), ds
        }(Bs),
        Ns = rs(rs({}, function(ss) {
          var ds = [],
            xs = null;
          return ss.forEach((function(ss) {
            var fs = bd(Ij.cssPrefix, ss);
            fs ? xs = fs : ss && ds.push(ss)
          })), {
            iconName: xs,
            rest: ds
          }
        }(Gs)), {}, {
          prefix: yd(Xs, {
            family: qs
          })
        });
      return rs(rs(rs({}, Ns), function(ss) {
        var ds = ss.values,
          xs = ss.family,
          fs = ss.canonical,
          Bs = ss.givenPrefix,
          Gs = void 0 === Bs ? "" : Bs,
          Ys = ss.styles,
          Xs = void 0 === Ys ? {} : Ys,
          rs = ss.config,
          Es = void 0 === rs ? {} : rs,
          qs = xs === ys,
          Ns = ds.includes("fa-duotone") || ds.includes("fad"),
          Ks = "duotone" === Es.familyDefault,
          ws = "fad" === fs.prefix || "fa-duotone" === fs.prefix;
        !qs && (Ns || Ks || ws) && (fs.prefix = "fad");
        (ds.includes("fa-brands") || ds.includes("fab")) && (fs.prefix = "fab");
        if (!fs.prefix && zd.includes(xs)) {
          if (Object.keys(Xs).find((function(ss) {
              return ld.includes(ss)
            })) || Es.autoFetchSvg) {
            var Ls = jj.get(xs).defaultShortPrefixId;
            fs.prefix = Ls, fs.iconName = vd(fs.prefix, fs.iconName) || fs.iconName
          }
        }
        "fa" !== fs.prefix && "fa" !== Gs || (fs.prefix = Td() || "fas");
        return fs
      }({
        values: ss,
        family: qs,
        styles: Ld,
        config: Ij,
        canonical: Ns,
        givenPrefix: fs
      })), function(ss, ds, xs) {
        var fs = xs.prefix,
          Bs = xs.iconName;
        if (ss || !fs || !Bs) return {
          prefix: fs,
          iconName: Bs
        };
        var Gs = "fa" === ds ? Ud(Bs) : {},
          Ys = vd(fs, Bs);
        Bs = Gs.iconName || Ys || Bs, "far" !== (fs = Gs.prefix || fs) || Ld.far || !Ld.fas || Ij.autoFetchSvg || (fs = "fas");
        return {
          prefix: fs,
          iconName: Bs
        }
      }(xs, fs, Ns))
    }
    var zd = sj.filter((function(ss) {
        return ss !== Ts || ss !== ys
      })),
      ld = Object.keys(Ej).filter((function(ss) {
        return ss !== Ts
      })).map((function(ss) {
        return Object.keys(Ej[ss])
      })).flat();
    var od = function() {
        return function(ss, ds, xs) {
          return ds && Bs(ss.prototype, ds), xs && Bs(ss, xs), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), ss
        }((function ss() {
          ! function(ss, ds) {
            if (!(ss instanceof ds)) throw new TypeError("Cannot call a class as a function")
          }(this, ss), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ss = this, ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
            var Bs = xs.reduce(this._pullDefinitions, {});
            Object.keys(Bs).forEach((function(ds) {
              ss.definitions[ds] = rs(rs({}, ss.definitions[ds] || {}), Bs[ds]), wd(ds, Bs[ds]);
              var xs = Uj[Ts][ds];
              xs && wd(xs, Bs[ds]), cd()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ss, ds) {
            var xs = ds.prefix && ds.iconName && ds.icon ? {
              0: ds
            } : ds;
            return Object.keys(xs).map((function(ds) {
              var fs = xs[ds],
                Bs = fs.prefix,
                Gs = fs.iconName,
                Ys = fs.icon,
                Xs = Ys[2];
              ss[Bs] || (ss[Bs] = {}), Xs.length > 0 && Xs.forEach((function(ds) {
                "string" === typeof ds && (ss[Bs][ds] = Ys)
              })), ss[Bs][Gs] = Ys
            })), ss
          }
        }])
      }(),
      md = [],
      Id = {},
      Qd = {},
      kd = Object.keys(Qd);

    function Pd(ss, ds) {
      for (var xs = arguments.length, fs = new Array(xs > 2 ? xs - 2 : 0), Bs = 2; Bs < xs; Bs++) fs[Bs - 2] = arguments[Bs];
      return (Id[ss] || []).forEach((function(ss) {
        ds = ss.apply(null, [ds].concat(fs))
      })), ds
    }

    function nd(ss) {
      for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
      (Id[ss] || []).forEach((function(ss) {
        ss.apply(null, xs)
      }))
    }

    function Md() {
      var ss = arguments[0],
        ds = Array.prototype.slice.call(arguments, 1);
      return Qd[ss] ? Qd[ss].apply(null, ds) : void 0
    }

    function td(ss) {
      "fa" === ss.prefix && (ss.prefix = "fas");
      var ds = ss.iconName,
        xs = ss.prefix || Td();
      if (ds) return ds = vd(xs, ds) || ds, Ed(hd.definitions, xs, ds) || Ed(Bd.styles, xs, ds)
    }
    var hd = new od,
      Dd = {
        i2svg: function() {
          var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return cs ? (nd("beforeI2svg", ss), Md("pseudoElements2svg", ss), Md("i2svg", ss)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ss, ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            xs = ds.autoReplaceSvgRoot;
          !1 === Ij.autoReplaceSvg && (Ij.autoReplaceSvg = !0), Ij.observeMutations = !0, ss = function() {
            jx({
              autoReplaceSvgRoot: xs
            }), nd("watch", ds)
          }, cs && (Xd ? setTimeout(ss, 0) : Gd.push(ss))
        }
      },
      sx = {
        noAuto: function() {
          Ij.autoReplaceSvg = !1, Ij.observeMutations = !1, nd("noAuto")
        },
        config: Ij,
        dom: Dd,
        parse: {
          icon: function(ss) {
            if (null === ss) return null;
            if ("object" === Ks(ss) && ss.prefix && ss.iconName) return {
              prefix: ss.prefix,
              iconName: vd(ss.prefix, ss.iconName) || ss.iconName
            };
            if (Array.isArray(ss) && 2 === ss.length) {
              var ds = 0 === ss[1].indexOf("fa-") ? ss[1].slice(3) : ss[1],
                xs = yd(ss[0]);
              return {
                prefix: xs,
                iconName: vd(xs, ds) || ds
              }
            }
            if ("string" === typeof ss && (ss.indexOf("".concat(Ij.cssPrefix, "-")) > -1 || ss.match(yj))) {
              var fs = Ad(ss.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: fs.prefix || Td(),
                iconName: vd(fs.prefix, fs.iconName) || fs.iconName
              }
            }
            if ("string" === typeof ss) {
              var Bs = Td();
              return {
                prefix: Bs,
                iconName: vd(Bs, ss) || ss
              }
            }
          }
        },
        library: hd,
        findIconDefinition: td,
        toHtml: rd
      },
      jx = function() {
        var ss = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          ds = void 0 === ss ? Ss : ss;
        (Object.keys(Bd.styles).length > 0 || Ij.autoFetchSvg) && cs && Ij.autoReplaceSvg && sx.dom.i2svg({
          node: ds
        })
      };

    function dx(ss, ds) {
      return Object.defineProperty(ss, "abstract", {
        get: ds
      }), Object.defineProperty(ss, "html", {
        get: function() {
          return ss.abstract.map((function(ss) {
            return rd(ss)
          }))
        }
      }), Object.defineProperty(ss, "node", {
        get: function() {
          if (cs) {
            var ds = Ss.createElement("div");
            return ds.innerHTML = ss.html, ds.children
          }
        }
      }), ss
    }

    function xx(ss) {
      var ds = ss.icons,
        xs = ds.main,
        fs = ds.mask,
        Bs = ss.prefix,
        Gs = ss.iconName,
        Ys = ss.transform,
        Xs = ss.symbol,
        Es = ss.maskId,
        qs = ss.extra,
        Ns = ss.watchable,
        Ks = void 0 !== Ns && Ns,
        ws = fs.found ? fs : xs,
        Ls = ws.width,
        Vs = ws.height,
        Fs = [Ij.replacementClass, Gs ? "".concat(Ij.cssPrefix, "-").concat(Gs) : ""].filter((function(ss) {
          return -1 === qs.classes.indexOf(ss)
        })).filter((function(ss) {
          return "" !== ss || !!ss
        })).concat(qs.classes).join(" "),
        is = {
          children: [],
          attributes: rs(rs({}, qs.attributes), {}, {
            "data-prefix": Bs,
            "data-icon": Gs,
            class: Fs,
            role: qs.attributes.role || "img",
            viewBox: "0 0 ".concat(Ls, " ").concat(Vs)
          })
        };
      (function(ss) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(ds) {
          return ds in ss
        }))
      })(qs.attributes) || qs.attributes["aria-hidden"] || (is.attributes["aria-hidden"] = "true"), Ks && (is.attributes[Fj] = "");
      var Os = rs(rs({}, is), {}, {
          prefix: Bs,
          iconName: Gs,
          main: xs,
          mask: fs,
          maskId: Es,
          transform: Ys,
          symbol: Xs,
          styles: rs({}, qs.styles)
        }),
        ps = fs.found && xs.found ? Md("generateAbstractMask", Os) || {
          children: [],
          attributes: {}
        } : Md("generateAbstractIcon", Os) || {
          children: [],
          attributes: {}
        },
        us = ps.children,
        gs = ps.attributes;
      return Os.children = us, Os.attributes = gs, Xs ? function(ss) {
        var ds = ss.prefix,
          xs = ss.iconName,
          fs = ss.children,
          Bs = ss.attributes,
          Gs = ss.symbol,
          Ys = !0 === Gs ? "".concat(ds, "-").concat(Ij.cssPrefix, "-").concat(xs) : Gs;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: rs(rs({}, Bs), {}, {
              id: Ys
            }),
            children: fs
          }]
        }]
      }(Os) : function(ss) {
        var ds = ss.children,
          xs = ss.main,
          fs = ss.mask,
          Bs = ss.attributes,
          Gs = ss.styles,
          Ys = ss.transform;
        if (sd(Ys) && xs.found && !fs.found) {
          var Xs = {
            x: xs.width / xs.height / 2,
            y: .5
          };
          Bs.style = Dj(rs(rs({}, Gs), {}, {
            "transform-origin": "".concat(Xs.x + Ys.x / 16, "em ").concat(Xs.y + Ys.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Bs,
          children: ds
        }]
      }(Os)
    }

    function fx(ss) {
      var ds = ss.content,
        xs = ss.width,
        fs = ss.height,
        Bs = ss.transform,
        Gs = ss.extra,
        Ys = ss.watchable,
        Xs = void 0 !== Ys && Ys,
        Es = rs(rs({}, Gs.attributes), {}, {
          class: Gs.classes.join(" ")
        });
      Xs && (Es[Fj] = "");
      var qs = rs({}, Gs.styles);
      sd(Bs) && (qs.transform = function(ss) {
        var ds = ss.transform,
          xs = ss.width,
          fs = void 0 === xs ? 16 : xs,
          Bs = ss.height,
          Gs = void 0 === Bs ? 16 : Bs,
          Ys = ss.startCentered,
          Xs = void 0 !== Ys && Ys,
          rs = "";
        return rs += Xs && Hs ? "translate(".concat(ds.x / kj - fs / 2, "em, ").concat(ds.y / kj - Gs / 2, "em) ") : Xs ? "translate(calc(-50% + ".concat(ds.x / kj, "em), calc(-50% + ").concat(ds.y / kj, "em)) ") : "translate(".concat(ds.x / kj, "em, ").concat(ds.y / kj, "em) "), rs += "scale(".concat(ds.size / kj * (ds.flipX ? -1 : 1), ", ").concat(ds.size / kj * (ds.flipY ? -1 : 1), ") "), rs + "rotate(".concat(ds.rotate, "deg) ")
      }({
        transform: Bs,
        startCentered: !0,
        width: xs,
        height: fs
      }), qs["-webkit-transform"] = qs.transform);
      var Ns = Dj(qs);
      Ns.length > 0 && (Es.style = Ns);
      var Ks = [];
      return Ks.push({
        tag: "span",
        attributes: Es,
        children: [ds]
      }), Ks
    }
    var Jx = Bd.styles;

    function Bx(ss) {
      var ds = ss[0],
        xs = ss[1],
        fs = Es(ss.slice(4), 1)[0];
      return {
        found: !0,
        width: ds,
        height: xs,
        icon: Array.isArray(fs) ? {
          tag: "g",
          attributes: {
            class: "".concat(Ij.cssPrefix, "-").concat(zj.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Ij.cssPrefix, "-").concat(zj.SECONDARY),
              fill: "currentColor",
              d: fs[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Ij.cssPrefix, "-").concat(zj.PRIMARY),
              fill: "currentColor",
              d: fs[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: fs
          }
        }
      }
    }
    var Gx = {
      found: !1,
      width: 512,
      height: 512
    };

    function Yx(ss, ds) {
      var xs = ds;
      return "fa" === ds && null !== Ij.styleDefault && (ds = Td()), new Promise((function(fs, Bs) {
        if ("fa" === xs) {
          var Gs = Ud(ss) || {};
          ss = Gs.iconName || ss, ds = Gs.prefix || ds
        }
        if (ss && ds && Jx[ds] && Jx[ds][ss]) return fs(Bx(Jx[ds][ss]));
        ! function(ss, ds) {
          Rj || Ij.showMissingIcons || !ss || console.error('Icon with name "'.concat(ss, '" and prefix "').concat(ds, '" is missing.'))
        }(ss, ds), fs(rs(rs({}, Gx), {}, {
          icon: Ij.showMissingIcons && ss && Md("missingIconAbstract") || {}
        }))
      }))
    }
    var Xx = function() {},
      rx = Ij.measurePerformance && Ws && Ws.mark && Ws.measure ? Ws : {
        mark: Xx,
        measure: Xx
      },
      Ex = 'FA "7.2.0"',
      qx = function(ss) {
        rx.mark("".concat(Ex, " ").concat(ss, " ends")), rx.measure("".concat(Ex, " ").concat(ss), "".concat(Ex, " ").concat(ss, " begins"), "".concat(Ex, " ").concat(ss, " ends"))
      },
      Nx = function(ss) {
        return rx.mark("".concat(Ex, " ").concat(ss, " begins")),
          function() {
            return qx(ss)
          }
      },
      Kx = function() {};

    function wx(ss) {
      return "string" === typeof(ss.getAttribute ? ss.getAttribute(Fj) : null)
    }

    function Lx(ss) {
      return Ss.createElementNS("http://www.w3.org/2000/svg", ss)
    }

    function Vx(ss) {
      return Ss.createElement(ss)
    }

    function Fx(ss) {
      var ds = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        xs = void 0 === ds ? "svg" === ss.tag ? Lx : Vx : ds;
      if ("string" === typeof ss) return Ss.createTextNode(ss);
      var fs = xs(ss.tag);
      return Object.keys(ss.attributes || []).forEach((function(ds) {
        fs.setAttribute(ds, ss.attributes[ds])
      })), (ss.children || []).forEach((function(ss) {
        fs.appendChild(Fx(ss, {
          ceFn: xs
        }))
      })), fs
    }
    var ix = {
      replace: function(ss) {
        var ds = ss[0];
        if (ds.parentNode)
          if (ss[1].forEach((function(ss) {
              ds.parentNode.insertBefore(Fx(ss), ds)
            })), null === ds.getAttribute(Fj) && Ij.keepOriginalSource) {
            var xs = Ss.createComment(function(ss) {
              var ds = " ".concat(ss.outerHTML, " ");
              return "".concat(ds, "Font Awesome fontawesome.com ")
            }(ds));
            ds.parentNode.replaceChild(xs, ds)
          } else ds.remove()
      },
      nest: function(ss) {
        var ds = ss[0],
          xs = ss[1];
        if (~tj(ds).indexOf(Ij.replacementClass)) return ix.replace(ss);
        var fs = new RegExp("".concat(Ij.cssPrefix, "-.*"));
        if (delete xs[0].attributes.id, xs[0].attributes.class) {
          var Bs = xs[0].attributes.class.split(" ").reduce((function(ss, ds) {
            return ds === Ij.replacementClass || ds.match(fs) ? ss.toSvg.push(ds) : ss.toNode.push(ds), ss
          }), {
            toNode: [],
            toSvg: []
          });
          xs[0].attributes.class = Bs.toSvg.join(" "), 0 === Bs.toNode.length ? ds.removeAttribute("class") : ds.setAttribute("class", Bs.toNode.join(" "))
        }
        var Gs = xs.map((function(ss) {
          return rd(ss)
        })).join("\n");
        ds.setAttribute(Fj, ""), ds.innerHTML = Gs
      }
    };

    function Ox(ss) {
      ss()
    }

    function px(ss, ds) {
      var xs = "function" === typeof ds ? ds : Kx;
      if (0 === ss.length) xs();
      else {
        var fs = Ox;
        "async" === Ij.mutateApproach && (fs = Rs.requestAnimationFrame || Ox), fs((function() {
          var ds = !0 === Ij.autoReplaceSvg ? ix.replace : ix[Ij.autoReplaceSvg] || ix.replace,
            fs = Nx("mutate");
          ss.map(ds), fs(), xs()
        }))
      }
    }
    var ux = !1;

    function gx() {
      ux = !0
    }

    function ex() {
      ux = !1
    }
    var Rx = null;

    function Sx(ss) {
      if (bs && Ij.observeMutations) {
        var ds = ss.treeCallback,
          xs = void 0 === ds ? Kx : ds,
          fs = ss.nodeCallback,
          Bs = void 0 === fs ? Kx : fs,
          Gs = ss.pseudoElementsCallback,
          Ys = void 0 === Gs ? Kx : Gs,
          Xs = ss.observeMutationsRoot,
          rs = void 0 === Xs ? Ss : Xs;
        Rx = new bs((function(ss) {
          if (!ux) {
            var ds = Td();
            Mj(ss).forEach((function(ss) {
              if ("childList" === ss.type && ss.addedNodes.length > 0 && !wx(ss.addedNodes[0]) && (Ij.searchPseudoElements && Ys(ss.target), xs(ss.target)), "attributes" === ss.type && ss.target.parentNode && Ij.searchPseudoElements && Ys([ss.target], !0), "attributes" === ss.type && wx(ss.target) && ~Aj.indexOf(ss.attributeName))
                if ("class" === ss.attributeName && function(ss) {
                    var ds = ss.getAttribute ? ss.getAttribute(Oj) : null,
                      xs = ss.getAttribute ? ss.getAttribute(pj) : null;
                    return ds && xs
                  }(ss.target)) {
                  var fs = Ad(tj(ss.target)),
                    Gs = fs.prefix,
                    Xs = fs.iconName;
                  ss.target.setAttribute(Oj, Gs || ds), Xs && ss.target.setAttribute(pj, Xs)
                } else(rs = ss.target) && rs.classList && rs.classList.contains && rs.classList.contains(Ij.replacementClass) && Bs(ss.target);
              var rs
            }))
          }
        })), cs && Rx.observe(rs, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function bx(ss) {
      var ds, xs, fs = ss.getAttribute("data-prefix"),
        Bs = ss.getAttribute("data-icon"),
        Gs = void 0 !== ss.innerText ? ss.innerText.trim() : "",
        Ys = Ad(tj(ss));
      return Ys.prefix || (Ys.prefix = Td()), fs && Bs && (Ys.prefix = fs, Ys.iconName = Bs), Ys.iconName && Ys.prefix || (Ys.prefix && Gs.length > 0 && (Ys.iconName = (ds = Ys.prefix, xs = ss.innerText, (gd[ds] || {})[xs] || Hd(Ys.prefix, Nd(ss.innerText)))), !Ys.iconName && Ij.autoFetchSvg && ss.firstChild && ss.firstChild.nodeType === Node.TEXT_NODE && (Ys.iconName = ss.firstChild.data)), Ys
    }

    function Wx(ss) {
      var ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        xs = bx(ss),
        fs = xs.iconName,
        Bs = xs.prefix,
        Gs = xs.rest,
        Ys = function(ss) {
          return Mj(ss.attributes).reduce((function(ss, ds) {
            return "class" !== ss.name && "style" !== ss.name && (ss[ds.name] = ds.value), ss
          }), {})
        }(ss),
        Xs = Pd("parseNodeAttributes", {}, ss),
        Es = ds.styleParser ? function(ss) {
          var ds = ss.getAttribute("style"),
            xs = [];
          return ds && (xs = ds.split(";").reduce((function(ss, ds) {
            var xs = ds.split(":"),
              fs = xs[0],
              Bs = xs.slice(1);
            return fs && Bs.length > 0 && (ss[fs] = Bs.join(":").trim()), ss
          }), {})), xs
        }(ss) : [];
      return rs({
        iconName: fs,
        prefix: Bs,
        transform: Pj,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Gs,
          styles: Es,
          attributes: Ys
        }
      }, Xs)
    }
    var cx = Bd.styles;

    function Hx(ss) {
      var ds = "nest" === Ij.autoReplaceSvg ? Wx(ss, {
        styleParser: !1
      }) : Wx(ss);
      return ~ds.extra.classes.indexOf(Zj) ? Md("generateLayersText", ss, ds) : Md("generateSvgReplacementMutation", ss, ds)
    }

    function vx(ss) {
      var ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!cs) return Promise.resolve();
      var xs = Ss.documentElement.classList,
        fs = function(ss) {
          return xs.add("".concat(uj, "-").concat(ss))
        },
        Bs = function(ss) {
          return xs.remove("".concat(uj, "-").concat(ss))
        },
        Gs = Ij.autoFetchSvg ? [].concat(qs(dj), qs(qj)) : Us.concat(Object.keys(cx));
      Gs.includes("fa") || Gs.push("fa");
      var Ys = [".".concat(Zj, ":not([").concat(Fj, "])")].concat(Gs.map((function(ss) {
        return ".".concat(ss, ":not([").concat(Fj, "])")
      }))).join(", ");
      if (0 === Ys.length) return Promise.resolve();
      var Xs = [];
      try {
        Xs = Mj(ss.querySelectorAll(Ys))
      } catch (Ns) {}
      if (!(Xs.length > 0)) return Promise.resolve();
      fs("pending"), Bs("complete");
      var rs = Nx("onTree"),
        Es = Xs.reduce((function(ss, ds) {
          try {
            var xs = Hx(ds);
            xs && ss.push(xs)
          } catch (Ns) {
            Rj || "MissingIcon" === Ns.name && console.error(Ns)
          }
          return ss
        }), []);
      return new Promise((function(ss, xs) {
        Promise.all(Es).then((function(xs) {
          px(xs, (function() {
            fs("active"), fs("complete"), Bs("pending"), "function" === typeof ds && ds(), rs(), ss()
          }))
        })).catch((function(ss) {
          rs(), xs(ss)
        }))
      }))
    }

    function Ux(ss) {
      var ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Hx(ss).then((function(ss) {
        ss && px([ss], ds)
      }))
    }
    var Tx = function(ss) {
        var ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xs = ds.transform,
          fs = void 0 === xs ? Pj : xs,
          Bs = ds.symbol,
          Gs = void 0 !== Bs && Bs,
          Ys = ds.mask,
          Xs = void 0 === Ys ? null : Ys,
          Es = ds.maskId,
          qs = void 0 === Es ? null : Es,
          Ns = ds.classes,
          Ks = void 0 === Ns ? [] : Ns,
          ws = ds.attributes,
          Ls = void 0 === ws ? {} : ws,
          Vs = ds.styles,
          Fs = void 0 === Vs ? {} : Vs;
        if (ss) {
          var is = ss.prefix,
            Os = ss.iconName,
            ps = ss.icon;
          return dx(rs({
            type: "icon"
          }, ss), (function() {
            return nd("beforeDOMElementCreation", {
              iconDefinition: ss,
              params: ds
            }), xx({
              icons: {
                main: Bx(ps),
                mask: Xs ? Bx(Xs.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: is,
              iconName: Os,
              transform: rs(rs({}, Pj), fs),
              symbol: Gs,
              maskId: qs,
              extra: {
                attributes: Ls,
                styles: Fs,
                classes: Ks
              }
            })
          }))
        }
      },
      yx = {
        mixout: function() {
          return {
            icon: (ss = Tx, function(ds) {
              var xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                fs = (ds || {}).icon ? ds : td(ds || {}),
                Bs = xs.mask;
              return Bs && (Bs = (Bs || {}).icon ? Bs : td(Bs || {})), ss(fs, rs(rs({}, xs), {}, {
                mask: Bs
              }))
            })
          };
          var ss
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ss) {
              return ss.treeCallback = vx, ss.nodeCallback = Ux, ss
            }
          }
        },
        provides: function(ss) {
          ss.i2svg = function(ss) {
            var ds = ss.node,
              xs = void 0 === ds ? Ss : ds,
              fs = ss.callback;
            return vx(xs, void 0 === fs ? function() {} : fs)
          }, ss.generateSvgReplacementMutation = function(ss, ds) {
            var xs = ds.iconName,
              fs = ds.prefix,
              Bs = ds.transform,
              Gs = ds.symbol,
              Ys = ds.mask,
              Xs = ds.maskId,
              rs = ds.extra;
            return new Promise((function(ds, qs) {
              Promise.all([Yx(xs, fs), Ys.iconName ? Yx(Ys.iconName, Ys.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Ys) {
                var qs = Es(Ys, 2),
                  Ns = qs[0],
                  Ks = qs[1];
                ds([ss, xx({
                  icons: {
                    main: Ns,
                    mask: Ks
                  },
                  prefix: fs,
                  iconName: xs,
                  transform: Bs,
                  symbol: Gs,
                  maskId: Xs,
                  extra: rs,
                  watchable: !0
                })])
              })).catch(qs)
            }))
          }, ss.generateAbstractIcon = function(ss) {
            var ds, xs = ss.children,
              fs = ss.attributes,
              Bs = ss.main,
              Gs = ss.transform,
              Ys = Dj(ss.styles);
            return Ys.length > 0 && (fs.style = Ys), sd(Gs) && (ds = Md("generateAbstractTransformGrouping", {
              main: Bs,
              transform: Gs,
              containerWidth: Bs.width,
              iconWidth: Bs.width
            })), xs.push(ds || Bs.icon), {
              children: xs,
              attributes: fs
            }
          }
        }
      },
      Zx = {
        mixout: function() {
          return {
            layer: function(ss) {
              var ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                xs = ds.classes,
                fs = void 0 === xs ? [] : xs;
              return dx({
                type: "layer"
              }, (function() {
                nd("beforeDOMElementCreation", {
                  assembler: ss,
                  params: ds
                });
                var xs = [];
                return ss((function(ss) {
                  Array.isArray(ss) ? ss.map((function(ss) {
                    xs = xs.concat(ss.abstract)
                  })) : xs = xs.concat(ss.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Ij.cssPrefix, "-layers")].concat(qs(fs)).join(" ")
                  },
                  children: xs
                }]
              }))
            }
          }
        }
      },
      Cx = {
        mixout: function() {
          return {
            counter: function(ss) {
              var ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                xs = ds.title,
                fs = void 0 === xs ? null : xs,
                Bs = ds.classes,
                Gs = void 0 === Bs ? [] : Bs,
                Ys = ds.attributes,
                Xs = void 0 === Ys ? {} : Ys,
                Es = ds.styles,
                Ns = void 0 === Es ? {} : Es;
              return dx({
                type: "counter",
                content: ss
              }, (function() {
                return nd("beforeDOMElementCreation", {
                    content: ss,
                    params: ds
                  }),
                  function(ss) {
                    var ds = ss.content,
                      xs = ss.extra,
                      fs = rs(rs({}, xs.attributes), {}, {
                        class: xs.classes.join(" ")
                      }),
                      Bs = Dj(xs.styles);
                    Bs.length > 0 && (fs.style = Bs);
                    var Gs = [];
                    return Gs.push({
                      tag: "span",
                      attributes: fs,
                      children: [ds]
                    }), Gs
                  }({
                    content: ss.toString(),
                    title: fs,
                    extra: {
                      attributes: Xs,
                      styles: Ns,
                      classes: ["".concat(Ij.cssPrefix, "-layers-counter")].concat(qs(Gs))
                    }
                  })
              }))
            }
          }
        }
      },
      Ax = {
        mixout: function() {
          return {
            text: function(ss) {
              var ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                xs = ds.transform,
                fs = void 0 === xs ? Pj : xs,
                Bs = ds.classes,
                Gs = void 0 === Bs ? [] : Bs,
                Ys = ds.attributes,
                Xs = void 0 === Ys ? {} : Ys,
                Es = ds.styles,
                Ns = void 0 === Es ? {} : Es;
              return dx({
                type: "text",
                content: ss
              }, (function() {
                return nd("beforeDOMElementCreation", {
                  content: ss,
                  params: ds
                }), fx({
                  content: ss,
                  transform: rs(rs({}, Pj), fs),
                  extra: {
                    attributes: Xs,
                    styles: Ns,
                    classes: ["".concat(Ij.cssPrefix, "-layers-text")].concat(qs(Gs))
                  }
                })
              }))
            }
          }
        },
        provides: function(ss) {
          ss.generateLayersText = function(ss, ds) {
            var xs = ds.transform,
              fs = ds.extra,
              Bs = null,
              Gs = null;
            if (Hs) {
              var Ys = parseInt(getComputedStyle(ss).fontSize, 10),
                Xs = ss.getBoundingClientRect();
              Bs = Xs.width / Ys, Gs = Xs.height / Ys
            }
            return Promise.resolve([ss, fx({
              content: ss.innerHTML,
              width: Bs,
              height: Gs,
              transform: xs,
              extra: fs,
              watchable: !0
            })])
          }
        }
      },
      zx = new RegExp('"', "ug"),
      ax = [1105920, 1112319],
      lx = rs(rs(rs(rs({}, {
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
      ox = Object.keys(lx).reduce((function(ss, ds) {
        return ss[ds.toLowerCase()] = lx[ds], ss
      }), {}),
      mx = Object.keys(ox).reduce((function(ss, ds) {
        var xs = ox[ds];
        return ss[ds] = xs[900] || qs(Object.entries(xs))[0][1], ss
      }), {});

    function Ix(ss, ds) {
      var xs = "".concat("data-fa-pseudo-element-pending").concat(ds.replace(":", "-"));
      return new Promise((function(fs, Bs) {
        if (null !== ss.getAttribute(xs)) return fs();
        var Gs = Mj(ss.children).filter((function(ss) {
            return ss.getAttribute(ij) === ds
          }))[0],
          Ys = Rs.getComputedStyle(ss, ds),
          Xs = Ys.getPropertyValue("font-family"),
          Es = Xs.match(Cj),
          Ns = Ys.getPropertyValue("font-weight"),
          Ks = Ys.getPropertyValue("content");
        if (Gs && !Es) return ss.removeChild(Gs), fs();
        if (Es && "none" !== Ks && "" !== Ks) {
          var ws = Ys.getPropertyValue("content"),
            Ls = function(ss, ds) {
              var xs = ss.replace(/^['"]|['"]$/g, "").toLowerCase(),
                fs = parseInt(ds),
                Bs = isNaN(fs) ? "normal" : fs;
              return (ox[xs] || {})[Bs] || mx[xs]
            }(Xs, Ns),
            Vs = function(ss) {
              return Nd(qs(ss.replace(zx, ""))[0] || "")
            }(ws),
            Fs = Es[0].startsWith("FontAwesome"),
            is = function(ss) {
              var ds = ss.getPropertyValue("font-feature-settings").includes("ss01"),
                xs = ss.getPropertyValue("content").replace(zx, ""),
                fs = xs.codePointAt(0),
                Bs = fs >= ax[0] && fs <= ax[1],
                Gs = 2 === xs.length && xs[0] === xs[1];
              return Bs || Gs || ds
            }(Ys),
            Os = Hd(Ls, Vs),
            ps = Os;
          if (Fs) {
            var us = function(ss) {
              var ds = Rd[ss],
                xs = Hd("fas", ss);
              return ds || (xs ? {
                prefix: "fas",
                iconName: xs
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Vs);
            us.iconName && us.prefix && (Os = us.iconName, Ls = us.prefix)
          }
          if (!Os || is || Gs && Gs.getAttribute(Oj) === Ls && Gs.getAttribute(pj) === ps) fs();
          else {
            ss.setAttribute(xs, ps), Gs && ss.removeChild(Gs);
            var gs = {
                iconName: null,
                prefix: null,
                transform: Pj,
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
              es = gs.extra;
            es.attributes[ij] = ds, Yx(Os, Ls).then((function(Bs) {
              var Gs = xx(rs(rs({}, gs), {}, {
                  icons: {
                    main: Bs,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Ls,
                  iconName: ps,
                  extra: es,
                  watchable: !0
                })),
                Ys = Ss.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === ds ? ss.insertBefore(Ys, ss.firstChild) : ss.appendChild(Ys), Ys.outerHTML = Gs.map((function(ss) {
                return rd(ss)
              })).join("\n"), ss.removeAttribute(xs), fs()
            })).catch(Bs)
          }
        } else fs()
      }))
    }

    function Qx(ss) {
      return Promise.all([Ix(ss, "::before"), Ix(ss, "::after")])
    }

    function kx(ss) {
      return ss.parentNode !== document.head && !~gj.indexOf(ss.tagName.toUpperCase()) && !ss.getAttribute(ij) && (!ss.parentNode || "svg" !== ss.parentNode.tagName)
    }
    var Px = function(ss) {
        return !!ss && ej.some((function(ds) {
          return ss.includes(ds)
        }))
      },
      nx = function(ss) {
        if (!ss) return [];
        var ds = new Set,
          xs = ss.split(/,(?![^()]*\))/).map((function(ss) {
            return ss.trim()
          }));
        xs = xs.flatMap((function(ss) {
          return ss.includes("(") ? ss : ss.split(",").map((function(ss) {
            return ss.trim()
          }))
        }));
        var fs, Bs = Gs(xs);
        try {
          for (Bs.s(); !(fs = Bs.n()).done;) {
            var Ys = fs.value;
            if (Px(Ys)) {
              var Xs = ej.reduce((function(ss, ds) {
                return ss.replace(ds, "")
              }), Ys);
              "" !== Xs && "*" !== Xs && ds.add(Xs)
            }
          }
        } catch (rs) {
          Bs.e(rs)
        } finally {
          Bs.f()
        }
        return ds
      };

    function Mx(ss) {
      if (cs) {
        var ds;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) ds = ss;
        else if (Ij.searchPseudoElementsFullScan) ds = ss.querySelectorAll("*");
        else {
          var xs, fs = new Set,
            Bs = Gs(document.styleSheets);
          try {
            for (Bs.s(); !(xs = Bs.n()).done;) {
              var Ys = xs.value;
              try {
                var Xs, rs = Gs(Ys.cssRules);
                try {
                  for (rs.s(); !(Xs = rs.n()).done;) {
                    var Es, qs = Xs.value,
                      Ns = Gs(nx(qs.selectorText));
                    try {
                      for (Ns.s(); !(Es = Ns.n()).done;) {
                        var Ks = Es.value;
                        fs.add(Ks)
                      }
                    } catch (Ls) {
                      Ns.e(Ls)
                    } finally {
                      Ns.f()
                    }
                  }
                } catch (Ls) {
                  rs.e(Ls)
                } finally {
                  rs.f()
                }
              } catch (Vs) {
                Ij.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Ys.href, " (").concat(Vs.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Ls) {
            Bs.e(Ls)
          } finally {
            Bs.f()
          }
          if (!fs.size) return;
          var ws = Array.from(fs).join(", ");
          try {
            ds = ss.querySelectorAll(ws)
          } catch (Fs) {}
        }
        return new Promise((function(ss, xs) {
          var fs = Mj(ds).filter(kx).map(Qx),
            Bs = Nx("searchPseudoElements");
          gx(), Promise.all(fs).then((function() {
            Bs(), ex(), ss()
          })).catch((function() {
            Bs(), ex(), xs()
          }))
        }))
      }
    }
    var tx = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ss) {
              return ss.pseudoElementsCallback = Mx, ss
            }
          }
        },
        provides: function(ss) {
          ss.pseudoElements2svg = function(ss) {
            var ds = ss.node,
              xs = void 0 === ds ? Ss : ds;
            Ij.searchPseudoElements && Mx(xs)
          }
        }
      },
      hx = !1,
      Dx = function(ss) {
        return ss.toLowerCase().split(" ").reduce((function(ss, ds) {
          var xs = ds.toLowerCase().split("-"),
            fs = xs[0],
            Bs = xs.slice(1).join("-");
          if (fs && "h" === Bs) return ss.flipX = !0, ss;
          if (fs && "v" === Bs) return ss.flipY = !0, ss;
          if (Bs = parseFloat(Bs), isNaN(Bs)) return ss;
          switch (fs) {
            case "grow":
              ss.size = ss.size + Bs;
              break;
            case "shrink":
              ss.size = ss.size - Bs;
              break;
            case "left":
              ss.x = ss.x - Bs;
              break;
            case "right":
              ss.x = ss.x + Bs;
              break;
            case "up":
              ss.y = ss.y - Bs;
              break;
            case "down":
              ss.y = ss.y + Bs;
              break;
            case "rotate":
              ss.rotate = ss.rotate + Bs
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
      sf = {
        mixout: function() {
          return {
            parse: {
              transform: function(ss) {
                return Dx(ss)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ss, ds) {
              var xs = ds.getAttribute("data-fa-transform");
              return xs && (ss.transform = Dx(xs)), ss
            }
          }
        },
        provides: function(ss) {
          ss.generateAbstractTransformGrouping = function(ss) {
            var ds = ss.main,
              xs = ss.transform,
              fs = ss.containerWidth,
              Bs = ss.iconWidth,
              Gs = {
                transform: "translate(".concat(fs / 2, " 256)")
              },
              Ys = "translate(".concat(32 * xs.x, ", ").concat(32 * xs.y, ") "),
              Xs = "scale(".concat(xs.size / 16 * (xs.flipX ? -1 : 1), ", ").concat(xs.size / 16 * (xs.flipY ? -1 : 1), ") "),
              Es = "rotate(".concat(xs.rotate, " 0 0)"),
              qs = {
                outer: Gs,
                inner: {
                  transform: "".concat(Ys, " ").concat(Xs, " ").concat(Es)
                },
                path: {
                  transform: "translate(".concat(Bs / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: rs({}, qs.outer),
              children: [{
                tag: "g",
                attributes: rs({}, qs.inner),
                children: [{
                  tag: ds.icon.tag,
                  children: ds.icon.children,
                  attributes: rs(rs({}, ds.icon.attributes), qs.path)
                }]
              }]
            }
          }
        }
      },
      jf = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function df(ss) {
      var ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ss.attributes && (ss.attributes.fill || ds) && (ss.attributes.fill = "black"), ss
    }
    var xf = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ss, ds) {
              var xs = ds.getAttribute("data-fa-mask"),
                fs = xs ? Ad(xs.split(" ").map((function(ss) {
                  return ss.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return fs.prefix || (fs.prefix = Td()), ss.mask = fs, ss.maskId = ds.getAttribute("data-fa-mask-id"), ss
            }
          }
        },
        provides: function(ss) {
          ss.generateAbstractMask = function(ss) {
            var ds, xs = ss.children,
              fs = ss.attributes,
              Bs = ss.main,
              Gs = ss.mask,
              Ys = ss.maskId,
              Xs = ss.transform,
              Es = Bs.width,
              qs = Bs.icon,
              Ns = Gs.width,
              Ks = Gs.icon,
              ws = function(ss) {
                var ds = ss.transform,
                  xs = ss.containerWidth,
                  fs = ss.iconWidth,
                  Bs = {
                    transform: "translate(".concat(xs / 2, " 256)")
                  },
                  Gs = "translate(".concat(32 * ds.x, ", ").concat(32 * ds.y, ") "),
                  Ys = "scale(".concat(ds.size / 16 * (ds.flipX ? -1 : 1), ", ").concat(ds.size / 16 * (ds.flipY ? -1 : 1), ") "),
                  Xs = "rotate(".concat(ds.rotate, " 0 0)");
                return {
                  outer: Bs,
                  inner: {
                    transform: "".concat(Gs, " ").concat(Ys, " ").concat(Xs)
                  },
                  path: {
                    transform: "translate(".concat(fs / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Xs,
                containerWidth: Ns,
                iconWidth: Es
              }),
              Ls = {
                tag: "rect",
                attributes: rs(rs({}, jf), {}, {
                  fill: "white"
                })
              },
              Vs = qs.children ? {
                children: qs.children.map(df)
              } : {},
              Fs = {
                tag: "g",
                attributes: rs({}, ws.inner),
                children: [df(rs({
                  tag: qs.tag,
                  attributes: rs(rs({}, qs.attributes), ws.path)
                }, Vs))]
              },
              is = {
                tag: "g",
                attributes: rs({}, ws.outer),
                children: [Fs]
              },
              Os = "mask-".concat(Ys || nj()),
              ps = "clip-".concat(Ys || nj()),
              us = {
                tag: "mask",
                attributes: rs(rs({}, jf), {}, {
                  id: Os,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Ls, is]
              },
              gs = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: ps
                  },
                  children: (ds = Ks, "g" === ds.tag ? ds.children : [ds])
                }, us]
              };
            return xs.push(gs, {
              tag: "rect",
              attributes: rs({
                fill: "currentColor",
                "clip-path": "url(#".concat(ps, ")"),
                mask: "url(#".concat(Os, ")")
              }, jf)
            }), {
              children: xs,
              attributes: fs
            }
          }
        }
      },
      ff = {
        provides: function(ss) {
          var ds = !1;
          Rs.matchMedia && (ds = Rs.matchMedia("(prefers-reduced-motion: reduce)").matches), ss.missingIconAbstract = function() {
            var ss = [],
              xs = {
                fill: "currentColor"
              },
              fs = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ss.push({
              tag: "path",
              attributes: rs(rs({}, xs), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Bs = rs(rs({}, fs), {}, {
                attributeName: "opacity"
              }),
              Gs = {
                tag: "circle",
                attributes: rs(rs({}, xs), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return ds || Gs.children.push({
              tag: "animate",
              attributes: rs(rs({}, fs), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: rs(rs({}, Bs), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ss.push(Gs), ss.push({
              tag: "path",
              attributes: rs(rs({}, xs), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: ds ? [] : [{
                tag: "animate",
                attributes: rs(rs({}, Bs), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), ds || ss.push({
              tag: "path",
              attributes: rs(rs({}, xs), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: rs(rs({}, Bs), {}, {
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
    ! function(ss, ds) {
      var xs = ds.mixoutsTo;
      md = ss, Id = {}, Object.keys(Qd).forEach((function(ss) {
        -1 === kd.indexOf(ss) && delete Qd[ss]
      })), md.forEach((function(ss) {
        var ds = ss.mixout ? ss.mixout() : {};
        if (Object.keys(ds).forEach((function(ss) {
            "function" === typeof ds[ss] && (xs[ss] = ds[ss]), "object" === Ks(ds[ss]) && Object.keys(ds[ss]).forEach((function(fs) {
              xs[ss] || (xs[ss] = {}), xs[ss][fs] = ds[ss][fs]
            }))
          })), ss.hooks) {
          var fs = ss.hooks();
          Object.keys(fs).forEach((function(ss) {
            Id[ss] || (Id[ss] = []), Id[ss].push(fs[ss])
          }))
        }
        ss.provides && ss.provides(Qd)
      }))
    }([fd, yx, Zx, Cx, Ax, tx, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              gx(), hx = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Sx(Pd("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Rx && Rx.disconnect()
          },
          watch: function(ss) {
            var ds = ss.observeMutationsRoot;
            hx ? ex() : Sx(Pd("mutationObserverCallbacks", {
              observeMutationsRoot: ds
            }))
          }
        }
      }
    }, sf, xf, ff, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ss, ds) {
            var xs = ds.getAttribute("data-fa-symbol"),
              fs = null !== xs && ("" === xs || xs);
            return ss.symbol = fs, ss
          }
        }
      }
    }], {
      mixoutsTo: sx
    });
    var Jf = sx.noAuto,
      Bf = sx.config,
      Gf = sx.library,
      Yf = sx.dom,
      Xf = sx.parse,
      rf = sx.findIconDefinition,
      Ef = sx.toHtml,
      qf = sx.icon,
      Nf = sx.layer,
      Kf = sx.text,
      wf = sx.counter
  },
  8544: ss => {
    ss.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);