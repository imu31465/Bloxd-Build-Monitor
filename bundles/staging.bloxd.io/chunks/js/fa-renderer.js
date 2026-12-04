/*! For license information please see 03psyh.fa-renderer.a5f2e304.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  8476: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      FontAwesomeIcon: () => Es
    });
    var Ps = qs(8467),
      as = qs(6673),
      Ys = qs.n(as),
      bs = qs(60);

    function gs(ss, Ms) {
      (null == Ms || Ms > ss.length) && (Ms = ss.length);
      for (var qs = 0, Ps = Array(Ms); qs < Ms; qs++) Ps[qs] = ss[qs];
      return Ps
    }

    function vs(ss, Ms, qs) {
      return (Ms = function(ss) {
        var Ms = function(ss, Ms) {
          if ("object" != typeof ss || !ss) return ss;
          var qs = ss[Symbol.toPrimitive];
          if (void 0 !== qs) {
            var Ps = qs.call(ss, Ms || "default");
            if ("object" != typeof Ps) return Ps;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ms ? String : Number)(ss)
        }(ss, "string");
        return "symbol" == typeof Ms ? Ms : Ms + ""
      }(Ms)) in ss ? Object.defineProperty(ss, Ms, {
        value: qs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Ms] = qs, ss
    }

    function Fs(ss, Ms) {
      var qs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ps = Object.getOwnPropertySymbols(ss);
        Ms && (Ps = Ps.filter((function(Ms) {
          return Object.getOwnPropertyDescriptor(ss, Ms).enumerable
        }))), qs.push.apply(qs, Ps)
      }
      return qs
    }

    function zs(ss) {
      for (var Ms = 1; Ms < arguments.length; Ms++) {
        var qs = null != arguments[Ms] ? arguments[Ms] : {};
        Ms % 2 ? Fs(Object(qs), !0).forEach((function(Ms) {
          vs(ss, Ms, qs[Ms])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(qs)) : Fs(Object(qs)).forEach((function(Ms) {
          Object.defineProperty(ss, Ms, Object.getOwnPropertyDescriptor(qs, Ms))
        }))
      }
      return ss
    }

    function Xs(ss, Ms) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Ms) {
        var qs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != qs) {
          var Ps, as, Ys, bs, gs = [],
            vs = !0,
            Fs = !1;
          try {
            if (Ys = (qs = qs.call(ss)).next, 0 === Ms) {
              if (Object(qs) !== qs) return;
              vs = !1
            } else
              for (; !(vs = (Ps = Ys.call(qs)).done) && (gs.push(Ps.value), gs.length !== Ms); vs = !0);
          } catch (ss) {
            Fs = !0, as = ss
          } finally {
            try {
              if (!vs && null != qs.return && (bs = qs.return(), Object(bs) !== bs)) return
            } finally {
              if (Fs) throw as
            }
          }
          return gs
        }
      }(ss, Ms) || Bs(ss, Ms) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ds(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return gs(ss)
      }(ss) || function(ss) {
        if ("undefined" != typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || Bs(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function os(ss) {
      return os = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, os(ss)
    }

    function Bs(ss, Ms) {
      if (ss) {
        if ("string" == typeof ss) return gs(ss, Ms);
        var qs = {}.toString.call(ss).slice(8, -1);
        return "Object" === qs && ss.constructor && (qs = ss.constructor.name), "Map" === qs || "Set" === qs ? Array.from(ss) : "Arguments" === qs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(qs) ? gs(ss, Ms) : void 0
      }
    }
    var Os;
    try {
      var is = qs(8478);
      Os = is.version
    } catch (Ss) {
      Os = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function Ds(ss) {
      var Ms = ss.beat,
        qs = ss.fade,
        Ps = ss.beatFade,
        as = ss.bounce,
        Ys = ss.shake,
        bs = ss.flash,
        gs = ss.spin,
        Fs = ss.spinPulse,
        zs = ss.spinReverse,
        ds = ss.pulse,
        os = ss.fixedWidth,
        Bs = ss.inverse,
        is = ss.border,
        Ds = ss.listItem,
        ts = ss.flip,
        Gs = ss.size,
        Zs = ss.rotation,
        Us = ss.pull,
        Qs = ss.swapOpacity,
        Ws = ss.rotateBy,
        Es = ss.widthAuto,
        cs = function(ss, Ms) {
          for (var qs = Xs(ss.split("-"), 2), Ps = qs[0], as = qs[1], Ys = Xs(Ms.split("-"), 2), bs = Ys[0], gs = Ys[1], vs = Ps.split("."), Fs = bs.split("."), zs = 0; zs < Math.max(vs.length, Fs.length); zs++) {
            var ds = vs[zs] || "0",
              os = Fs[zs] || "0",
              Bs = parseInt(ds, 10),
              Os = parseInt(os, 10);
            if (Bs !== Os) return Bs > Os
          }
          for (var is = 0; is < Math.max(vs.length, Fs.length); is++) {
            var Ds = vs[is] || "0",
              ts = Fs[is] || "0";
            if (Ds !== ts && Ds.length !== ts.length) return Ds.length < ts.length
          }
          return !(as && !gs)
        }(Os, "7.0.0"),
        Ss = vs(vs(vs(vs(vs(vs({
          "fa-beat": Ms,
          "fa-fade": qs,
          "fa-beat-fade": Ps,
          "fa-bounce": as,
          "fa-shake": Ys,
          "fa-flash": bs,
          "fa-spin": gs,
          "fa-spin-reverse": zs,
          "fa-spin-pulse": Fs,
          "fa-pulse": ds,
          "fa-fw": os,
          "fa-inverse": Bs,
          "fa-border": is,
          "fa-li": Ds,
          "fa-flip": !0 === ts,
          "fa-flip-horizontal": "horizontal" === ts || "both" === ts,
          "fa-flip-vertical": "vertical" === ts || "both" === ts
        }, "fa-".concat(Gs), "undefined" !== typeof Gs && null !== Gs), "fa-rotate-".concat(Zs), "undefined" !== typeof Zs && null !== Zs && 0 !== Zs), "fa-pull-".concat(Us), "undefined" !== typeof Us && null !== Us), "fa-swap-opacity", Qs), "fa-rotate-by", cs && Ws), "fa-width-auto", cs && Es);
      return Object.keys(Ss).map((function(ss) {
        return Ss[ss] ? ss : null
      })).filter((function(ss) {
        return ss
      }))
    }

    function ts(ss) {
      return Ms = ss, (Ms -= 0) === Ms ? ss : (ss = ss.replace(/[\-_\s]+(.)?/g, (function(ss, Ms) {
        return Ms ? Ms.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ss.substr(1);
      var Ms
    }
    var Gs = ["style"];
    var Zs = !1;
    try {
      Zs = !0
    } catch (Ss) {}

    function Us(ss) {
      return ss && "object" === os(ss) && ss.prefix && ss.iconName && ss.icon ? ss : Ps.parse.icon ? Ps.parse.icon(ss) : null === ss ? null : ss && "object" === os(ss) && ss.prefix && ss.iconName ? ss : Array.isArray(ss) && 2 === ss.length ? {
        prefix: ss[0],
        iconName: ss[1]
      } : "string" === typeof ss ? {
        prefix: "fas",
        iconName: ss
      } : void 0
    }

    function Qs(ss, Ms) {
      return Array.isArray(Ms) && Ms.length > 0 || !Array.isArray(Ms) && Ms ? vs({}, ss, Ms) : {}
    }
    var Ws = {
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
      Es = bs.forwardRef((function(ss, Ms) {
        var qs = zs(zs({}, Ws), ss),
          as = qs.icon,
          Ys = qs.mask,
          bs = qs.symbol,
          gs = qs.className,
          vs = qs.title,
          Fs = qs.titleId,
          Xs = qs.maskId,
          os = Us(as),
          Bs = Qs("classes", [].concat(ds(Ds(qs)), ds((gs || "").split(" ")))),
          Os = Qs("transform", "string" === typeof qs.transform ? Ps.parse.transform(qs.transform) : qs.transform),
          is = Qs("mask", Us(Ys)),
          ts = (0, Ps.icon)(os, zs(zs(zs(zs({}, Bs), Os), is), {}, {
            symbol: bs,
            title: vs,
            titleId: Fs,
            maskId: Xs
          }));
        if (!ts) return function() {
          var ss;
          !Zs && console && "function" === typeof console.error && (ss = console).error.apply(ss, arguments)
        }("Could not find icon", os), null;
        var Gs = ts.abstract,
          Es = {
            ref: Ms
          };
        return Object.keys(qs).forEach((function(ss) {
          Ws.hasOwnProperty(ss) || (Es[ss] = qs[ss])
        })), cs(Gs[0], Es)
      }));
    Es.displayName = "FontAwesomeIcon", Es.propTypes = {
      beat: Ys().bool,
      border: Ys().bool,
      beatFade: Ys().bool,
      bounce: Ys().bool,
      className: Ys().string,
      fade: Ys().bool,
      flash: Ys().bool,
      mask: Ys().oneOfType([Ys().object, Ys().array, Ys().string]),
      maskId: Ys().string,
      fixedWidth: Ys().bool,
      inverse: Ys().bool,
      flip: Ys().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Ys().oneOfType([Ys().object, Ys().array, Ys().string]),
      listItem: Ys().bool,
      pull: Ys().oneOf(["right", "left"]),
      pulse: Ys().bool,
      rotation: Ys().oneOf([0, 90, 180, 270]),
      rotateBy: Ys().bool,
      shake: Ys().bool,
      size: Ys().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Ys().bool,
      spinPulse: Ys().bool,
      spinReverse: Ys().bool,
      symbol: Ys().oneOfType([Ys().bool, Ys().string]),
      title: Ys().string,
      titleId: Ys().string,
      transform: Ys().oneOfType([Ys().string, Ys().object]),
      swapOpacity: Ys().bool,
      widthAuto: Ys().bool
    };
    var cs = function ss(Ms, qs) {
      var Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof qs) return qs;
      var as = (qs.children || []).map((function(qs) {
          return ss(Ms, qs)
        })),
        Ys = Object.keys(qs.attributes || {}).reduce((function(ss, Ms) {
          var Ps = qs.attributes[Ms];
          switch (Ms) {
            case "class":
              ss.attrs.className = Ps, delete qs.attributes.class;
              break;
            case "style":
              ss.attrs.style = Ps.split(";").map((function(ss) {
                return ss.trim()
              })).filter((function(ss) {
                return ss
              })).reduce((function(ss, Ms) {
                var qs, Ps = Ms.indexOf(":"),
                  as = ts(Ms.slice(0, Ps)),
                  Ys = Ms.slice(Ps + 1).trim();
                return as.startsWith("webkit") ? ss[(qs = as, qs.charAt(0).toUpperCase() + qs.slice(1))] = Ys : ss[as] = Ys, ss
              }), {});
              break;
            default:
              0 === Ms.indexOf("aria-") || 0 === Ms.indexOf("data-") ? ss.attrs[Ms.toLowerCase()] = Ps : ss.attrs[ts(Ms)] = Ps
          }
          return ss
        }), {
          attrs: {}
        }),
        bs = Ps.style,
        gs = void 0 === bs ? {} : bs,
        vs = function(ss, Ms) {
          if (null == ss) return {};
          var qs, Ps, as = function(ss, Ms) {
            if (null == ss) return {};
            var qs = {};
            for (var Ps in ss)
              if ({}.hasOwnProperty.call(ss, Ps)) {
                if (-1 !== Ms.indexOf(Ps)) continue;
                qs[Ps] = ss[Ps]
              } return qs
          }(ss, Ms);
          if (Object.getOwnPropertySymbols) {
            var Ys = Object.getOwnPropertySymbols(ss);
            for (Ps = 0; Ps < Ys.length; Ps++) qs = Ys[Ps], -1 === Ms.indexOf(qs) && {}.propertyIsEnumerable.call(ss, qs) && (as[qs] = ss[qs])
          }
          return as
        }(Ps, Gs);
      return Ys.attrs.style = zs(zs({}, Ys.attrs.style), gs), Ms.apply(void 0, [qs.tag, zs(zs({}, Ys.attrs), vs)].concat(ds(as)))
    }.bind(null, bs.createElement)
  },
  6681: (ss, Ms, qs) => {
    var Ps = qs(6683);

    function as() {}

    function Ys() {}
    Ys.resetWarningCache = as, ss.exports = function() {
      function ss(ss, Ms, qs, as, Ys, bs) {
        if (bs !== Ps) {
          var gs = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gs.name = "Invariant Violation", gs
        }
      }

      function Ms() {
        return ss
      }
      ss.isRequired = ss;
      var qs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: Ms,
        element: ss,
        elementType: ss,
        instanceOf: Ms,
        node: ss,
        objectOf: Ms,
        oneOf: Ms,
        oneOfType: Ms,
        shape: Ms,
        exact: Ms,
        checkPropTypes: Ys,
        resetWarningCache: as
      };
      return qs.PropTypes = qs, qs
    }
  },
  6673: (ss, Ms, qs) => {
    ss.exports = qs(6681)()
  },
  6683: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8467: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      (null == Ms || Ms > ss.length) && (Ms = ss.length);
      for (var qs = 0, Ps = Array(Ms); qs < Ms; qs++) Ps[qs] = ss[qs];
      return Ps
    }

    function as(ss, Ms) {
      for (var qs = 0; qs < Ms.length; qs++) {
        var Ps = Ms[qs];
        Ps.enumerable = Ps.enumerable || !1, Ps.configurable = !0, "value" in Ps && (Ps.writable = !0), Object.defineProperty(ss, Xs(Ps.key), Ps)
      }
    }

    function Ys(ss, Ms) {
      var qs = "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
      if (!qs) {
        if (Array.isArray(ss) || (qs = os(ss)) || Ms && ss && "number" == typeof ss.length) {
          qs && (ss = qs);
          var Ps = 0,
            as = function() {};
          return {
            s: as,
            n: function() {
              return Ps >= ss.length ? {
                done: !0
              } : {
                done: !1,
                value: ss[Ps++]
              }
            },
            e: function(ss) {
              throw ss
            },
            f: as
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Ys, bs = !0,
        gs = !1;
      return {
        s: function() {
          qs = qs.call(ss)
        },
        n: function() {
          var ss = qs.next();
          return bs = ss.done, ss
        },
        e: function(ss) {
          gs = !0, Ys = ss
        },
        f: function() {
          try {
            bs || null == qs.return || qs.return()
          } finally {
            if (gs) throw Ys
          }
        }
      }
    }

    function bs(ss, Ms, qs) {
      return (Ms = Xs(Ms)) in ss ? Object.defineProperty(ss, Ms, {
        value: qs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Ms] = qs, ss
    }

    function gs(ss, Ms) {
      var qs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ps = Object.getOwnPropertySymbols(ss);
        Ms && (Ps = Ps.filter((function(Ms) {
          return Object.getOwnPropertyDescriptor(ss, Ms).enumerable
        }))), qs.push.apply(qs, Ps)
      }
      return qs
    }

    function vs(ss) {
      for (var Ms = 1; Ms < arguments.length; Ms++) {
        var qs = null != arguments[Ms] ? arguments[Ms] : {};
        Ms % 2 ? gs(Object(qs), !0).forEach((function(Ms) {
          bs(ss, Ms, qs[Ms])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(qs)) : gs(Object(qs)).forEach((function(Ms) {
          Object.defineProperty(ss, Ms, Object.getOwnPropertyDescriptor(qs, Ms))
        }))
      }
      return ss
    }

    function Fs(ss, Ms) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Ms) {
        var qs = null == ss ? null : "undefined" != typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null != qs) {
          var Ps, as, Ys, bs, gs = [],
            vs = !0,
            Fs = !1;
          try {
            if (Ys = (qs = qs.call(ss)).next, 0 === Ms) {
              if (Object(qs) !== qs) return;
              vs = !1
            } else
              for (; !(vs = (Ps = Ys.call(qs)).done) && (gs.push(Ps.value), gs.length !== Ms); vs = !0);
          } catch (ss) {
            Fs = !0, as = ss
          } finally {
            try {
              if (!vs && null != qs.return && (bs = qs.return(), Object(bs) !== bs)) return
            } finally {
              if (Fs) throw as
            }
          }
          return gs
        }
      }(ss, Ms) || os(ss, Ms) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zs(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Ps(ss)
      }(ss) || function(ss) {
        if ("undefined" != typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || os(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xs(ss) {
      var Ms = function(ss, Ms) {
        if ("object" != typeof ss || !ss) return ss;
        var qs = ss[Symbol.toPrimitive];
        if (void 0 !== qs) {
          var Ps = qs.call(ss, Ms || "default");
          if ("object" != typeof Ps) return Ps;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ms ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == typeof Ms ? Ms : Ms + ""
    }

    function ds(ss) {
      return ds = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ds(ss)
    }

    function os(ss, Ms) {
      if (ss) {
        if ("string" == typeof ss) return Ps(ss, Ms);
        var qs = {}.toString.call(ss).slice(8, -1);
        return "Object" === qs && ss.constructor && (qs = ss.constructor.name), "Map" === qs || "Set" === qs ? Array.from(ss) : "Arguments" === qs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(qs) ? Ps(ss, Ms) : void 0
      }
    }
    qs.r(Ms), qs.d(Ms, {
      api: () => jq,
      config: () => aa,
      counter: () => oa,
      dom: () => ba,
      findIconDefinition: () => va,
      icon: () => za,
      layer: () => Xa,
      library: () => Ya,
      noAuto: () => Pa,
      parse: () => ga,
      text: () => da,
      toHtml: () => Fa
    });
    var Bs = function() {},
      Os = {},
      is = {},
      Ds = null,
      ts = {
        mark: Bs,
        measure: Bs
      };
    try {
      "undefined" !== typeof window && (Os = window), "undefined" !== typeof document && (is = document), "undefined" !== typeof MutationObserver && (Ds = MutationObserver), "undefined" !== typeof performance && (ts = performance)
    } catch (es) {}
    var Gs, Zs, Us = (Os.navigator || {}).userAgent,
      Qs = void 0 === Us ? "" : Us,
      Ws = Os,
      Es = is,
      cs = Ds,
      Ss = ts,
      ps = (Ws.document, !!Es.documentElement && !!Es.head && "function" === typeof Es.addEventListener && "function" === typeof Es.createElement),
      Hs = ~Qs.indexOf("MSIE") || ~Qs.indexOf("Trident/"),
      Ks = {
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
      ns = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Is = "classic",
      ks = "duotone",
      xs = "sharp",
      Ls = "sharp-duotone",
      Ts = "chisel",
      ls = "etch",
      As = "graphite",
      fs = "jelly",
      Rs = "jelly-duo",
      ys = "jelly-fill",
      Cs = "notdog",
      es = "notdog-duo",
      hs = "slab",
      Ns = "slab-press",
      us = "thumbprint",
      Vs = "utility",
      ws = "utility-duo",
      rs = "utility-fill",
      ms = "whiteboard",
      sM = [Is, ks, xs, Ls, Ts, ls, As, fs, Rs, ys, Cs, es, hs, Ns, us, Vs, ws, rs, ms],
      MM = (bs(bs(bs(bs(bs(bs(bs(bs(bs(bs(Gs = {}, Is, "Classic"), ks, "Duotone"), xs, "Sharp"), Ls, "Sharp Duotone"), Ts, "Chisel"), ls, "Etch"), As, "Graphite"), fs, "Jelly"), Rs, "Jelly Duo"), ys, "Jelly Fill"), bs(bs(bs(bs(bs(bs(bs(bs(bs(Gs, Cs, "Notdog"), es, "Notdog Duo"), hs, "Slab"), Ns, "Slab Press"), us, "Thumbprint"), Vs, "Utility"), ws, "Utility Duo"), rs, "Utility Fill"), ms, "Whiteboard"), new Map([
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
      qM = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      PM = {
        fak: "kit",
        "fa-kit": "kit"
      },
      aM = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      YM = (bs(bs({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      bM = {
        "kit-duotone": "fakd"
      },
      gM = "duotone-group",
      vM = "swap-opacity",
      FM = "primary",
      zM = "secondary",
      XM = (bs(bs(bs(bs(bs(bs(bs(bs(bs(bs(Zs = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), bs(bs(bs(bs(bs(bs(bs(bs(bs(Zs, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), bs(bs({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      dM = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      oM = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      BM = oM.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      OM = [].concat(zs(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", gM, vM, FM, zM]).concat(oM.map((function(ss) {
        return "".concat(ss, "x")
      }))).concat(BM.map((function(ss) {
        return "w-".concat(ss)
      }))),
      JM = "___FONT_AWESOME___",
      iM = "svg-inline--fa",
      DM = "data-fa-i2svg",
      tM = "data-fa-pseudo-element",
      GM = "data-prefix",
      ZM = "data-icon",
      UM = "fontawesome-i2svg",
      QM = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      WM = ["::before", "::after", ":before", ":after"],
      EM = function() {
        try {
          return !0
        } catch (ss) {
          return !1
        }
      }();

    function cM(ss) {
      return new Proxy(ss, {
        get: function(ss, Ms) {
          return Ms in ss ? ss[Ms] : ss[Is]
        }
      })
    }
    var SM = vs({}, Ks);
    SM[Is] = vs(vs(vs(vs({}, {
      "fa-duotone": "duotone"
    }), Ks[Is]), PM), aM);
    var pM = cM(SM),
      HM = vs({}, {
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
    HM[Is] = vs(vs(vs(vs({}, {
      duotone: "fad"
    }), HM[Is]), YM), bM);
    var KM = cM(HM),
      nM = vs({}, XM);
    nM[Is] = vs(vs({}, nM[Is]), {
      fak: "fa-kit"
    });
    var IM = cM(nM),
      kM = vs({}, {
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
    kM[Is] = vs(vs({}, kM[Is]), {
      "fa-kit": "fak"
    });
    cM(kM);
    var xM = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      LM = "fa-layers-text",
      TM = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      lM = (cM(vs({}, {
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
      AM = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      fM = [].concat(zs(["kit"]), zs(OM)),
      RM = Ws.FontAwesomeConfig || {};
    if (Es && "function" === typeof Es.querySelector) {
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
        var Ms = Fs(ss, 2),
          qs = Ms[0],
          Ps = Ms[1],
          as = function(ss) {
            return "" === ss || "false" !== ss && ("true" === ss || ss)
          }(function(ss) {
            var Ms = Es.querySelector("script[" + ss + "]");
            if (Ms) return Ms.getAttribute(ss)
          }(qs));
        void 0 !== as && null !== as && (RM[Ps] = as)
      }))
    }
    var yM = {
      styleDefault: "solid",
      familyDefault: Is,
      cssPrefix: "fa",
      replacementClass: iM,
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
    RM.familyPrefix && (RM.cssPrefix = RM.familyPrefix);
    var CM = vs(vs({}, yM), RM);
    CM.autoReplaceSvg || (CM.observeMutations = !1);
    var eM = {};
    Object.keys(yM).forEach((function(ss) {
      Object.defineProperty(eM, ss, {
        enumerable: !0,
        set: function(Ms) {
          CM[ss] = Ms, hM.forEach((function(ss) {
            return ss(eM)
          }))
        },
        get: function() {
          return CM[ss]
        }
      })
    })), Object.defineProperty(eM, "familyPrefix", {
      enumerable: !0,
      set: function(ss) {
        CM.cssPrefix = ss, hM.forEach((function(ss) {
          return ss(eM)
        }))
      },
      get: function() {
        return CM.cssPrefix
      }
    }), Ws.FontAwesomeConfig = eM;
    var hM = [];
    var NM = 16,
      uM = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function VM() {
      for (var ss = 12, Ms = ""; ss-- > 0;) Ms += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Ms
    }

    function wM(ss) {
      for (var Ms = [], qs = (ss || []).length >>> 0; qs--;) Ms[qs] = ss[qs];
      return Ms
    }

    function rM(ss) {
      return ss.classList ? wM(ss.classList) : (ss.getAttribute("class") || "").split(" ").filter((function(ss) {
        return ss
      }))
    }

    function jM(ss) {
      return "".concat(ss).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function mM(ss) {
      return Object.keys(ss || {}).reduce((function(Ms, qs) {
        return Ms + "".concat(qs, ": ").concat(ss[qs].trim(), ";")
      }), "")
    }

    function sq(ss) {
      return ss.size !== uM.size || ss.x !== uM.x || ss.y !== uM.y || ss.rotate !== uM.rotate || ss.flipX || ss.flipY
    }

    function Mq() {
      var ss = "fa",
        Ms = iM,
        qs = eM.cssPrefix,
        Ps = eM.replacementClass,
        as = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (qs !== ss || Ps !== Ms) {
        var Ys = new RegExp("\\.".concat(ss, "\\-"), "g"),
          bs = new RegExp("\\--".concat(ss, "\\-"), "g"),
          gs = new RegExp("\\.".concat(Ms), "g");
        as = as.replace(Ys, ".".concat(qs, "-")).replace(bs, "--".concat(qs, "-")).replace(gs, ".".concat(Ps))
      }
      return as
    }
    var qq = !1;

    function Pq() {
      eM.autoAddCss && !qq && (! function(ss) {
        if (ss && ps) {
          var Ms = Es.createElement("style");
          Ms.setAttribute("type", "text/css"), Ms.innerHTML = ss;
          for (var qs = Es.head.childNodes, Ps = null, as = qs.length - 1; as > -1; as--) {
            var Ys = qs[as],
              bs = (Ys.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(bs) > -1 && (Ps = Ys)
          }
          Es.head.insertBefore(Ms, Ps)
        }
      }(Mq()), qq = !0)
    }
    var aq = {
        mixout: function() {
          return {
            dom: {
              css: Mq,
              insertCss: Pq
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Pq()
            },
            beforeI2svg: function() {
              Pq()
            }
          }
        }
      },
      Yq = Ws || {};
    Yq[JM] || (Yq[JM] = {}), Yq[JM].styles || (Yq[JM].styles = {}), Yq[JM].hooks || (Yq[JM].hooks = {}), Yq[JM].shims || (Yq[JM].shims = []);
    var bq = Yq[JM],
      gq = [],
      vq = function() {
        Es.removeEventListener("DOMContentLoaded", vq), Fq = 1, gq.map((function(ss) {
          return ss()
        }))
      },
      Fq = !1;

    function zq(ss) {
      var Ms = ss.tag,
        qs = ss.attributes,
        Ps = void 0 === qs ? {} : qs,
        as = ss.children,
        Ys = void 0 === as ? [] : as;
      return "string" === typeof ss ? jM(ss) : "<".concat(Ms, " ").concat(function(ss) {
        return Object.keys(ss || {}).reduce((function(Ms, qs) {
          return Ms + "".concat(qs, '="').concat(jM(ss[qs]), '" ')
        }), "").trim()
      }(Ps), ">").concat(Ys.map(zq).join(""), "</").concat(Ms, ">")
    }

    function Xq(ss, Ms, qs) {
      if (ss && ss[Ms] && ss[Ms][qs]) return {
        prefix: Ms,
        iconName: qs,
        icon: ss[Ms][qs]
      }
    }
    ps && ((Fq = (Es.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Es.readyState)) || Es.addEventListener("DOMContentLoaded", vq));
    var dq = function(ss, Ms, qs, Ps) {
      var as, Ys, bs, gs = Object.keys(ss),
        vs = gs.length,
        Fs = void 0 !== Ps ? function(ss, Ms) {
          return function(qs, Ps, as, Ys) {
            return ss.call(Ms, qs, Ps, as, Ys)
          }
        }(Ms, Ps) : Ms;
      for (void 0 === qs ? (as = 1, bs = ss[gs[0]]) : (as = 0, bs = qs); as < vs; as++) bs = Fs(bs, ss[Ys = gs[as]], Ys, ss);
      return bs
    };

    function oq(ss) {
      return 1 !== zs(ss).length ? null : ss.codePointAt(0).toString(16)
    }

    function Bq(ss) {
      return Object.keys(ss).reduce((function(Ms, qs) {
        var Ps = ss[qs];
        return !!Ps.icon ? Ms[Ps.iconName] = Ps.icon : Ms[qs] = Ps, Ms
      }), {})
    }

    function Oq(ss, Ms) {
      var qs = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Ps = void 0 !== qs && qs,
        as = Bq(Ms);
      "function" !== typeof bq.hooks.addPack || Ps ? bq.styles[ss] = vs(vs({}, bq.styles[ss] || {}), as) : bq.hooks.addPack(ss, Bq(Ms)), "fas" === ss && Oq("fa", Ms)
    }
    var Jq = bq.styles,
      iq = bq.shims,
      Dq = Object.keys(IM),
      tq = Dq.reduce((function(ss, Ms) {
        return ss[Ms] = Object.keys(IM[Ms]), ss
      }), {}),
      Gq = null,
      Zq = {},
      Uq = {},
      Qq = {},
      Wq = {},
      Eq = {};

    function cq(ss, Ms) {
      var qs, Ps = Ms.split("-"),
        as = Ps[0],
        Ys = Ps.slice(1).join("-");
      return as !== ss || "" === Ys || (qs = Ys, ~fM.indexOf(qs)) ? null : Ys
    }
    var Sq, pq = function() {
      var ss = function(ss) {
        return dq(Jq, (function(Ms, qs, Ps) {
          return Ms[Ps] = dq(qs, ss, {}), Ms
        }), {})
      };
      Zq = ss((function(ss, Ms, qs) {
        (Ms[3] && (ss[Ms[3]] = qs), Ms[2]) && Ms[2].filter((function(ss) {
          return "number" === typeof ss
        })).forEach((function(Ms) {
          ss[Ms.toString(16)] = qs
        }));
        return ss
      })), Uq = ss((function(ss, Ms, qs) {
        (ss[qs] = qs, Ms[2]) && Ms[2].filter((function(ss) {
          return "string" === typeof ss
        })).forEach((function(Ms) {
          ss[Ms] = qs
        }));
        return ss
      })), Eq = ss((function(ss, Ms, qs) {
        var Ps = Ms[2];
        return ss[qs] = qs, Ps.forEach((function(Ms) {
          ss[Ms] = qs
        })), ss
      }));
      var Ms = "far" in Jq || eM.autoFetchSvg,
        qs = dq(iq, (function(ss, qs) {
          var Ps = qs[0],
            as = qs[1],
            Ys = qs[2];
          return "far" !== as || Ms || (as = "fas"), "string" === typeof Ps && (ss.names[Ps] = {
            prefix: as,
            iconName: Ys
          }), "number" === typeof Ps && (ss.unicodes[Ps.toString(16)] = {
            prefix: as,
            iconName: Ys
          }), ss
        }), {
          names: {},
          unicodes: {}
        });
      Qq = qs.names, Wq = qs.unicodes, Gq = kq(eM.styleDefault, {
        family: eM.familyDefault
      })
    };

    function Hq(ss, Ms) {
      return (Zq[ss] || {})[Ms]
    }

    function Kq(ss, Ms) {
      return (Eq[ss] || {})[Ms]
    }

    function nq(ss) {
      return Qq[ss] || {
        prefix: null,
        iconName: null
      }
    }

    function Iq() {
      return Gq
    }
    Sq = function(ss) {
      Gq = kq(ss.styleDefault, {
        family: eM.familyDefault
      })
    }, hM.push(Sq), pq();

    function kq(ss) {
      var Ms = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        qs = void 0 === Ms ? Is : Ms,
        Ps = pM[qs][ss];
      if (qs === ks && !ss) return "fad";
      var as = KM[qs][ss] || KM[qs][Ps],
        Ys = ss in bq.styles ? ss : null;
      return as || Ys || null
    }

    function xq(ss) {
      return ss.sort().filter((function(ss, Ms, qs) {
        return qs.indexOf(ss) === Ms
      }))
    }
    var Lq = dM.concat(qM);

    function Tq(ss) {
      var Ms = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        qs = void 0 !== Ms && Ms,
        Ps = null,
        as = xq(ss.filter((function(ss) {
          return Lq.includes(ss)
        }))),
        Ys = xq(ss.filter((function(ss) {
          return !Lq.includes(ss)
        }))),
        bs = Fs(as.filter((function(ss) {
          return Ps = ss, !ns.includes(ss)
        })), 1)[0],
        gs = void 0 === bs ? null : bs,
        zs = function(ss) {
          var Ms = Is,
            qs = Dq.reduce((function(ss, Ms) {
              return ss[Ms] = "".concat(eM.cssPrefix, "-").concat(Ms), ss
            }), {});
          return sM.forEach((function(Ps) {
            (ss.includes(qs[Ps]) || ss.some((function(ss) {
              return tq[Ps].includes(ss)
            }))) && (Ms = Ps)
          })), Ms
        }(as),
        Xs = vs(vs({}, function(ss) {
          var Ms = [],
            qs = null;
          return ss.forEach((function(ss) {
            var Ps = cq(eM.cssPrefix, ss);
            Ps ? qs = Ps : ss && Ms.push(ss)
          })), {
            iconName: qs,
            rest: Ms
          }
        }(Ys)), {}, {
          prefix: kq(gs, {
            family: zs
          })
        });
      return vs(vs(vs({}, Xs), function(ss) {
        var Ms = ss.values,
          qs = ss.family,
          Ps = ss.canonical,
          as = ss.givenPrefix,
          Ys = void 0 === as ? "" : as,
          bs = ss.styles,
          gs = void 0 === bs ? {} : bs,
          vs = ss.config,
          Fs = void 0 === vs ? {} : vs,
          zs = qs === ks,
          Xs = Ms.includes("fa-duotone") || Ms.includes("fad"),
          ds = "duotone" === Fs.familyDefault,
          os = "fad" === Ps.prefix || "fa-duotone" === Ps.prefix;
        !zs && (Xs || ds || os) && (Ps.prefix = "fad");
        (Ms.includes("fa-brands") || Ms.includes("fab")) && (Ps.prefix = "fab");
        if (!Ps.prefix && lq.includes(qs)) {
          if (Object.keys(gs).find((function(ss) {
              return Aq.includes(ss)
            })) || Fs.autoFetchSvg) {
            var Bs = MM.get(qs).defaultShortPrefixId;
            Ps.prefix = Bs, Ps.iconName = Kq(Ps.prefix, Ps.iconName) || Ps.iconName
          }
        }
        "fa" !== Ps.prefix && "fa" !== Ys || (Ps.prefix = Iq() || "fas");
        return Ps
      }({
        values: ss,
        family: zs,
        styles: Jq,
        config: eM,
        canonical: Xs,
        givenPrefix: Ps
      })), function(ss, Ms, qs) {
        var Ps = qs.prefix,
          as = qs.iconName;
        if (ss || !Ps || !as) return {
          prefix: Ps,
          iconName: as
        };
        var Ys = "fa" === Ms ? nq(as) : {},
          bs = Kq(Ps, as);
        as = Ys.iconName || bs || as, "far" !== (Ps = Ys.prefix || Ps) || Jq.far || !Jq.fas || eM.autoFetchSvg || (Ps = "fas");
        return {
          prefix: Ps,
          iconName: as
        }
      }(qs, Ps, Xs))
    }
    var lq = sM.filter((function(ss) {
        return ss !== Is || ss !== ks
      })),
      Aq = Object.keys(XM).filter((function(ss) {
        return ss !== Is
      })).map((function(ss) {
        return Object.keys(XM[ss])
      })).flat();
    var fq = function() {
        return function(ss, Ms, qs) {
          return Ms && as(ss.prototype, Ms), qs && as(ss, qs), Object.defineProperty(ss, "prototype", {
            writable: !1
          }), ss
        }((function ss() {
          ! function(ss, Ms) {
            if (!(ss instanceof Ms)) throw new TypeError("Cannot call a class as a function")
          }(this, ss), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ss = this, Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
            var as = qs.reduce(this._pullDefinitions, {});
            Object.keys(as).forEach((function(Ms) {
              ss.definitions[Ms] = vs(vs({}, ss.definitions[Ms] || {}), as[Ms]), Oq(Ms, as[Ms]);
              var qs = IM[Is][Ms];
              qs && Oq(qs, as[Ms]), pq()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ss, Ms) {
            var qs = Ms.prefix && Ms.iconName && Ms.icon ? {
              0: Ms
            } : Ms;
            return Object.keys(qs).map((function(Ms) {
              var Ps = qs[Ms],
                as = Ps.prefix,
                Ys = Ps.iconName,
                bs = Ps.icon,
                gs = bs[2];
              ss[as] || (ss[as] = {}), gs.length > 0 && gs.forEach((function(Ms) {
                "string" === typeof Ms && (ss[as][Ms] = bs)
              })), ss[as][Ys] = bs
            })), ss
          }
        }])
      }(),
      Rq = [],
      yq = {},
      Cq = {},
      eq = Object.keys(Cq);

    function hq(ss, Ms) {
      for (var qs = arguments.length, Ps = new Array(qs > 2 ? qs - 2 : 0), as = 2; as < qs; as++) Ps[as - 2] = arguments[as];
      return (yq[ss] || []).forEach((function(ss) {
        Ms = ss.apply(null, [Ms].concat(Ps))
      })), Ms
    }

    function Nq(ss) {
      for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
      (yq[ss] || []).forEach((function(ss) {
        ss.apply(null, qs)
      }))
    }

    function uq() {
      var ss = arguments[0],
        Ms = Array.prototype.slice.call(arguments, 1);
      return Cq[ss] ? Cq[ss].apply(null, Ms) : void 0
    }

    function Vq(ss) {
      "fa" === ss.prefix && (ss.prefix = "fas");
      var Ms = ss.iconName,
        qs = ss.prefix || Iq();
      if (Ms) return Ms = Kq(qs, Ms) || Ms, Xq(wq.definitions, qs, Ms) || Xq(bq.styles, qs, Ms)
    }
    var wq = new fq,
      rq = {
        i2svg: function() {
          var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ps ? (Nq("beforeI2svg", ss), uq("pseudoElements2svg", ss), uq("i2svg", ss)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ss, Ms = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            qs = Ms.autoReplaceSvgRoot;
          !1 === eM.autoReplaceSvg && (eM.autoReplaceSvg = !0), eM.observeMutations = !0, ss = function() {
            mq({
              autoReplaceSvgRoot: qs
            }), Nq("watch", Ms)
          }, ps && (Fq ? setTimeout(ss, 0) : gq.push(ss))
        }
      },
      jq = {
        noAuto: function() {
          eM.autoReplaceSvg = !1, eM.observeMutations = !1, Nq("noAuto")
        },
        config: eM,
        dom: rq,
        parse: {
          icon: function(ss) {
            if (null === ss) return null;
            if ("object" === ds(ss) && ss.prefix && ss.iconName) return {
              prefix: ss.prefix,
              iconName: Kq(ss.prefix, ss.iconName) || ss.iconName
            };
            if (Array.isArray(ss) && 2 === ss.length) {
              var Ms = 0 === ss[1].indexOf("fa-") ? ss[1].slice(3) : ss[1],
                qs = kq(ss[0]);
              return {
                prefix: qs,
                iconName: Kq(qs, Ms) || Ms
              }
            }
            if ("string" === typeof ss && (ss.indexOf("".concat(eM.cssPrefix, "-")) > -1 || ss.match(xM))) {
              var Ps = Tq(ss.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Ps.prefix || Iq(),
                iconName: Kq(Ps.prefix, Ps.iconName) || Ps.iconName
              }
            }
            if ("string" === typeof ss) {
              var as = Iq();
              return {
                prefix: as,
                iconName: Kq(as, ss) || ss
              }
            }
          }
        },
        library: wq,
        findIconDefinition: Vq,
        toHtml: zq
      },
      mq = function() {
        var ss = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Ms = void 0 === ss ? Es : ss;
        (Object.keys(bq.styles).length > 0 || eM.autoFetchSvg) && ps && eM.autoReplaceSvg && jq.dom.i2svg({
          node: Ms
        })
      };

    function sP(ss, Ms) {
      return Object.defineProperty(ss, "abstract", {
        get: Ms
      }), Object.defineProperty(ss, "html", {
        get: function() {
          return ss.abstract.map((function(ss) {
            return zq(ss)
          }))
        }
      }), Object.defineProperty(ss, "node", {
        get: function() {
          if (ps) {
            var Ms = Es.createElement("div");
            return Ms.innerHTML = ss.html, Ms.children
          }
        }
      }), ss
    }

    function MP(ss) {
      var Ms = ss.icons,
        qs = Ms.main,
        Ps = Ms.mask,
        as = ss.prefix,
        Ys = ss.iconName,
        bs = ss.transform,
        gs = ss.symbol,
        Fs = ss.maskId,
        zs = ss.extra,
        Xs = ss.watchable,
        ds = void 0 !== Xs && Xs,
        os = Ps.found ? Ps : qs,
        Bs = os.width,
        Os = os.height,
        is = [eM.replacementClass, Ys ? "".concat(eM.cssPrefix, "-").concat(Ys) : ""].filter((function(ss) {
          return -1 === zs.classes.indexOf(ss)
        })).filter((function(ss) {
          return "" !== ss || !!ss
        })).concat(zs.classes).join(" "),
        Ds = {
          children: [],
          attributes: vs(vs({}, zs.attributes), {}, {
            "data-prefix": as,
            "data-icon": Ys,
            class: is,
            role: zs.attributes.role || "img",
            viewBox: "0 0 ".concat(Bs, " ").concat(Os)
          })
        };
      (function(ss) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Ms) {
          return Ms in ss
        }))
      })(zs.attributes) || zs.attributes["aria-hidden"] || (Ds.attributes["aria-hidden"] = "true"), ds && (Ds.attributes[DM] = "");
      var ts = vs(vs({}, Ds), {}, {
          prefix: as,
          iconName: Ys,
          main: qs,
          mask: Ps,
          maskId: Fs,
          transform: bs,
          symbol: gs,
          styles: vs({}, zs.styles)
        }),
        Gs = Ps.found && qs.found ? uq("generateAbstractMask", ts) || {
          children: [],
          attributes: {}
        } : uq("generateAbstractIcon", ts) || {
          children: [],
          attributes: {}
        },
        Zs = Gs.children,
        Us = Gs.attributes;
      return ts.children = Zs, ts.attributes = Us, gs ? function(ss) {
        var Ms = ss.prefix,
          qs = ss.iconName,
          Ps = ss.children,
          as = ss.attributes,
          Ys = ss.symbol,
          bs = !0 === Ys ? "".concat(Ms, "-").concat(eM.cssPrefix, "-").concat(qs) : Ys;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: vs(vs({}, as), {}, {
              id: bs
            }),
            children: Ps
          }]
        }]
      }(ts) : function(ss) {
        var Ms = ss.children,
          qs = ss.main,
          Ps = ss.mask,
          as = ss.attributes,
          Ys = ss.styles,
          bs = ss.transform;
        if (sq(bs) && qs.found && !Ps.found) {
          var gs = {
            x: qs.width / qs.height / 2,
            y: .5
          };
          as.style = mM(vs(vs({}, Ys), {}, {
            "transform-origin": "".concat(gs.x + bs.x / 16, "em ").concat(gs.y + bs.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: as,
          children: Ms
        }]
      }(ts)
    }

    function qP(ss) {
      var Ms = ss.content,
        qs = ss.width,
        Ps = ss.height,
        as = ss.transform,
        Ys = ss.extra,
        bs = ss.watchable,
        gs = void 0 !== bs && bs,
        Fs = vs(vs({}, Ys.attributes), {}, {
          class: Ys.classes.join(" ")
        });
      gs && (Fs[DM] = "");
      var zs = vs({}, Ys.styles);
      sq(as) && (zs.transform = function(ss) {
        var Ms = ss.transform,
          qs = ss.width,
          Ps = void 0 === qs ? 16 : qs,
          as = ss.height,
          Ys = void 0 === as ? 16 : as,
          bs = ss.startCentered,
          gs = void 0 !== bs && bs,
          vs = "";
        return vs += gs && Hs ? "translate(".concat(Ms.x / NM - Ps / 2, "em, ").concat(Ms.y / NM - Ys / 2, "em) ") : gs ? "translate(calc(-50% + ".concat(Ms.x / NM, "em), calc(-50% + ").concat(Ms.y / NM, "em)) ") : "translate(".concat(Ms.x / NM, "em, ").concat(Ms.y / NM, "em) "), vs += "scale(".concat(Ms.size / NM * (Ms.flipX ? -1 : 1), ", ").concat(Ms.size / NM * (Ms.flipY ? -1 : 1), ") "), vs + "rotate(".concat(Ms.rotate, "deg) ")
      }({
        transform: as,
        startCentered: !0,
        width: qs,
        height: Ps
      }), zs["-webkit-transform"] = zs.transform);
      var Xs = mM(zs);
      Xs.length > 0 && (Fs.style = Xs);
      var ds = [];
      return ds.push({
        tag: "span",
        attributes: Fs,
        children: [Ms]
      }), ds
    }
    var PP = bq.styles;

    function aP(ss) {
      var Ms = ss[0],
        qs = ss[1],
        Ps = Fs(ss.slice(4), 1)[0];
      return {
        found: !0,
        width: Ms,
        height: qs,
        icon: Array.isArray(Ps) ? {
          tag: "g",
          attributes: {
            class: "".concat(eM.cssPrefix, "-").concat(AM.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(eM.cssPrefix, "-").concat(AM.SECONDARY),
              fill: "currentColor",
              d: Ps[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(eM.cssPrefix, "-").concat(AM.PRIMARY),
              fill: "currentColor",
              d: Ps[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Ps
          }
        }
      }
    }
    var YP = {
      found: !1,
      width: 512,
      height: 512
    };

    function bP(ss, Ms) {
      var qs = Ms;
      return "fa" === Ms && null !== eM.styleDefault && (Ms = Iq()), new Promise((function(Ps, as) {
        if ("fa" === qs) {
          var Ys = nq(ss) || {};
          ss = Ys.iconName || ss, Ms = Ys.prefix || Ms
        }
        if (ss && Ms && PP[Ms] && PP[Ms][ss]) return Ps(aP(PP[Ms][ss]));
        ! function(ss, Ms) {
          EM || eM.showMissingIcons || !ss || console.error('Icon with name "'.concat(ss, '" and prefix "').concat(Ms, '" is missing.'))
        }(ss, Ms), Ps(vs(vs({}, YP), {}, {
          icon: eM.showMissingIcons && ss && uq("missingIconAbstract") || {}
        }))
      }))
    }
    var gP = function() {},
      vP = eM.measurePerformance && Ss && Ss.mark && Ss.measure ? Ss : {
        mark: gP,
        measure: gP
      },
      FP = 'FA "7.2.0"',
      zP = function(ss) {
        vP.mark("".concat(FP, " ").concat(ss, " ends")), vP.measure("".concat(FP, " ").concat(ss), "".concat(FP, " ").concat(ss, " begins"), "".concat(FP, " ").concat(ss, " ends"))
      },
      XP = function(ss) {
        return vP.mark("".concat(FP, " ").concat(ss, " begins")),
          function() {
            return zP(ss)
          }
      },
      dP = function() {};

    function oP(ss) {
      return "string" === typeof(ss.getAttribute ? ss.getAttribute(DM) : null)
    }

    function BP(ss) {
      return Es.createElementNS("http://www.w3.org/2000/svg", ss)
    }

    function OP(ss) {
      return Es.createElement(ss)
    }

    function JP(ss) {
      var Ms = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        qs = void 0 === Ms ? "svg" === ss.tag ? BP : OP : Ms;
      if ("string" === typeof ss) return Es.createTextNode(ss);
      var Ps = qs(ss.tag);
      return Object.keys(ss.attributes || []).forEach((function(Ms) {
        Ps.setAttribute(Ms, ss.attributes[Ms])
      })), (ss.children || []).forEach((function(ss) {
        Ps.appendChild(JP(ss, {
          ceFn: qs
        }))
      })), Ps
    }
    var iP = {
      replace: function(ss) {
        var Ms = ss[0];
        if (Ms.parentNode)
          if (ss[1].forEach((function(ss) {
              Ms.parentNode.insertBefore(JP(ss), Ms)
            })), null === Ms.getAttribute(DM) && eM.keepOriginalSource) {
            var qs = Es.createComment(function(ss) {
              var Ms = " ".concat(ss.outerHTML, " ");
              return "".concat(Ms, "Font Awesome fontawesome.com ")
            }(Ms));
            Ms.parentNode.replaceChild(qs, Ms)
          } else Ms.remove()
      },
      nest: function(ss) {
        var Ms = ss[0],
          qs = ss[1];
        if (~rM(Ms).indexOf(eM.replacementClass)) return iP.replace(ss);
        var Ps = new RegExp("".concat(eM.cssPrefix, "-.*"));
        if (delete qs[0].attributes.id, qs[0].attributes.class) {
          var as = qs[0].attributes.class.split(" ").reduce((function(ss, Ms) {
            return Ms === eM.replacementClass || Ms.match(Ps) ? ss.toSvg.push(Ms) : ss.toNode.push(Ms), ss
          }), {
            toNode: [],
            toSvg: []
          });
          qs[0].attributes.class = as.toSvg.join(" "), 0 === as.toNode.length ? Ms.removeAttribute("class") : Ms.setAttribute("class", as.toNode.join(" "))
        }
        var Ys = qs.map((function(ss) {
          return zq(ss)
        })).join("\n");
        Ms.setAttribute(DM, ""), Ms.innerHTML = Ys
      }
    };

    function DP(ss) {
      ss()
    }

    function tP(ss, Ms) {
      var qs = "function" === typeof Ms ? Ms : dP;
      if (0 === ss.length) qs();
      else {
        var Ps = DP;
        "async" === eM.mutateApproach && (Ps = Ws.requestAnimationFrame || DP), Ps((function() {
          var Ms = !0 === eM.autoReplaceSvg ? iP.replace : iP[eM.autoReplaceSvg] || iP.replace,
            Ps = XP("mutate");
          ss.map(Ms), Ps(), qs()
        }))
      }
    }
    var GP = !1;

    function ZP() {
      GP = !0
    }

    function UP() {
      GP = !1
    }
    var QP = null;

    function WP(ss) {
      if (cs && eM.observeMutations) {
        var Ms = ss.treeCallback,
          qs = void 0 === Ms ? dP : Ms,
          Ps = ss.nodeCallback,
          as = void 0 === Ps ? dP : Ps,
          Ys = ss.pseudoElementsCallback,
          bs = void 0 === Ys ? dP : Ys,
          gs = ss.observeMutationsRoot,
          vs = void 0 === gs ? Es : gs;
        QP = new cs((function(ss) {
          if (!GP) {
            var Ms = Iq();
            wM(ss).forEach((function(ss) {
              if ("childList" === ss.type && ss.addedNodes.length > 0 && !oP(ss.addedNodes[0]) && (eM.searchPseudoElements && bs(ss.target), qs(ss.target)), "attributes" === ss.type && ss.target.parentNode && eM.searchPseudoElements && bs([ss.target], !0), "attributes" === ss.type && oP(ss.target) && ~lM.indexOf(ss.attributeName))
                if ("class" === ss.attributeName && function(ss) {
                    var Ms = ss.getAttribute ? ss.getAttribute(GM) : null,
                      qs = ss.getAttribute ? ss.getAttribute(ZM) : null;
                    return Ms && qs
                  }(ss.target)) {
                  var Ps = Tq(rM(ss.target)),
                    Ys = Ps.prefix,
                    gs = Ps.iconName;
                  ss.target.setAttribute(GM, Ys || Ms), gs && ss.target.setAttribute(ZM, gs)
                } else(vs = ss.target) && vs.classList && vs.classList.contains && vs.classList.contains(eM.replacementClass) && as(ss.target);
              var vs
            }))
          }
        })), ps && QP.observe(vs, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function EP(ss) {
      var Ms, qs, Ps = ss.getAttribute("data-prefix"),
        as = ss.getAttribute("data-icon"),
        Ys = void 0 !== ss.innerText ? ss.innerText.trim() : "",
        bs = Tq(rM(ss));
      return bs.prefix || (bs.prefix = Iq()), Ps && as && (bs.prefix = Ps, bs.iconName = as), bs.iconName && bs.prefix || (bs.prefix && Ys.length > 0 && (bs.iconName = (Ms = bs.prefix, qs = ss.innerText, (Uq[Ms] || {})[qs] || Hq(bs.prefix, oq(ss.innerText)))), !bs.iconName && eM.autoFetchSvg && ss.firstChild && ss.firstChild.nodeType === Node.TEXT_NODE && (bs.iconName = ss.firstChild.data)), bs
    }

    function cP(ss) {
      var Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        qs = EP(ss),
        Ps = qs.iconName,
        as = qs.prefix,
        Ys = qs.rest,
        bs = function(ss) {
          return wM(ss.attributes).reduce((function(ss, Ms) {
            return "class" !== ss.name && "style" !== ss.name && (ss[Ms.name] = Ms.value), ss
          }), {})
        }(ss),
        gs = hq("parseNodeAttributes", {}, ss),
        Fs = Ms.styleParser ? function(ss) {
          var Ms = ss.getAttribute("style"),
            qs = [];
          return Ms && (qs = Ms.split(";").reduce((function(ss, Ms) {
            var qs = Ms.split(":"),
              Ps = qs[0],
              as = qs.slice(1);
            return Ps && as.length > 0 && (ss[Ps] = as.join(":").trim()), ss
          }), {})), qs
        }(ss) : [];
      return vs({
        iconName: Ps,
        prefix: as,
        transform: uM,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Ys,
          styles: Fs,
          attributes: bs
        }
      }, gs)
    }
    var SP = bq.styles;

    function pP(ss) {
      var Ms = "nest" === eM.autoReplaceSvg ? cP(ss, {
        styleParser: !1
      }) : cP(ss);
      return ~Ms.extra.classes.indexOf(LM) ? uq("generateLayersText", ss, Ms) : uq("generateSvgReplacementMutation", ss, Ms)
    }

    function HP(ss) {
      var Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!ps) return Promise.resolve();
      var qs = Es.documentElement.classList,
        Ps = function(ss) {
          return qs.add("".concat(UM, "-").concat(ss))
        },
        as = function(ss) {
          return qs.remove("".concat(UM, "-").concat(ss))
        },
        Ys = eM.autoFetchSvg ? [].concat(zs(qM), zs(dM)) : ns.concat(Object.keys(SP));
      Ys.includes("fa") || Ys.push("fa");
      var bs = [".".concat(LM, ":not([").concat(DM, "])")].concat(Ys.map((function(ss) {
        return ".".concat(ss, ":not([").concat(DM, "])")
      }))).join(", ");
      if (0 === bs.length) return Promise.resolve();
      var gs = [];
      try {
        gs = wM(ss.querySelectorAll(bs))
      } catch (Xs) {}
      if (!(gs.length > 0)) return Promise.resolve();
      Ps("pending"), as("complete");
      var vs = XP("onTree"),
        Fs = gs.reduce((function(ss, Ms) {
          try {
            var qs = pP(Ms);
            qs && ss.push(qs)
          } catch (Xs) {
            EM || "MissingIcon" === Xs.name && console.error(Xs)
          }
          return ss
        }), []);
      return new Promise((function(ss, qs) {
        Promise.all(Fs).then((function(qs) {
          tP(qs, (function() {
            Ps("active"), Ps("complete"), as("pending"), "function" === typeof Ms && Ms(), vs(), ss()
          }))
        })).catch((function(ss) {
          vs(), qs(ss)
        }))
      }))
    }

    function KP(ss) {
      var Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      pP(ss).then((function(ss) {
        ss && tP([ss], Ms)
      }))
    }
    var nP = function(ss) {
        var Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          qs = Ms.transform,
          Ps = void 0 === qs ? uM : qs,
          as = Ms.symbol,
          Ys = void 0 !== as && as,
          bs = Ms.mask,
          gs = void 0 === bs ? null : bs,
          Fs = Ms.maskId,
          zs = void 0 === Fs ? null : Fs,
          Xs = Ms.classes,
          ds = void 0 === Xs ? [] : Xs,
          os = Ms.attributes,
          Bs = void 0 === os ? {} : os,
          Os = Ms.styles,
          is = void 0 === Os ? {} : Os;
        if (ss) {
          var Ds = ss.prefix,
            ts = ss.iconName,
            Gs = ss.icon;
          return sP(vs({
            type: "icon"
          }, ss), (function() {
            return Nq("beforeDOMElementCreation", {
              iconDefinition: ss,
              params: Ms
            }), MP({
              icons: {
                main: aP(Gs),
                mask: gs ? aP(gs.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Ds,
              iconName: ts,
              transform: vs(vs({}, uM), Ps),
              symbol: Ys,
              maskId: zs,
              extra: {
                attributes: Bs,
                styles: is,
                classes: ds
              }
            })
          }))
        }
      },
      IP = {
        mixout: function() {
          return {
            icon: (ss = nP, function(Ms) {
              var qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ps = (Ms || {}).icon ? Ms : Vq(Ms || {}),
                as = qs.mask;
              return as && (as = (as || {}).icon ? as : Vq(as || {})), ss(Ps, vs(vs({}, qs), {}, {
                mask: as
              }))
            })
          };
          var ss
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ss) {
              return ss.treeCallback = HP, ss.nodeCallback = KP, ss
            }
          }
        },
        provides: function(ss) {
          ss.i2svg = function(ss) {
            var Ms = ss.node,
              qs = void 0 === Ms ? Es : Ms,
              Ps = ss.callback;
            return HP(qs, void 0 === Ps ? function() {} : Ps)
          }, ss.generateSvgReplacementMutation = function(ss, Ms) {
            var qs = Ms.iconName,
              Ps = Ms.prefix,
              as = Ms.transform,
              Ys = Ms.symbol,
              bs = Ms.mask,
              gs = Ms.maskId,
              vs = Ms.extra;
            return new Promise((function(Ms, zs) {
              Promise.all([bP(qs, Ps), bs.iconName ? bP(bs.iconName, bs.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(bs) {
                var zs = Fs(bs, 2),
                  Xs = zs[0],
                  ds = zs[1];
                Ms([ss, MP({
                  icons: {
                    main: Xs,
                    mask: ds
                  },
                  prefix: Ps,
                  iconName: qs,
                  transform: as,
                  symbol: Ys,
                  maskId: gs,
                  extra: vs,
                  watchable: !0
                })])
              })).catch(zs)
            }))
          }, ss.generateAbstractIcon = function(ss) {
            var Ms, qs = ss.children,
              Ps = ss.attributes,
              as = ss.main,
              Ys = ss.transform,
              bs = mM(ss.styles);
            return bs.length > 0 && (Ps.style = bs), sq(Ys) && (Ms = uq("generateAbstractTransformGrouping", {
              main: as,
              transform: Ys,
              containerWidth: as.width,
              iconWidth: as.width
            })), qs.push(Ms || as.icon), {
              children: qs,
              attributes: Ps
            }
          }
        }
      },
      kP = {
        mixout: function() {
          return {
            layer: function(ss) {
              var Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                qs = Ms.classes,
                Ps = void 0 === qs ? [] : qs;
              return sP({
                type: "layer"
              }, (function() {
                Nq("beforeDOMElementCreation", {
                  assembler: ss,
                  params: Ms
                });
                var qs = [];
                return ss((function(ss) {
                  Array.isArray(ss) ? ss.map((function(ss) {
                    qs = qs.concat(ss.abstract)
                  })) : qs = qs.concat(ss.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(eM.cssPrefix, "-layers")].concat(zs(Ps)).join(" ")
                  },
                  children: qs
                }]
              }))
            }
          }
        }
      },
      xP = {
        mixout: function() {
          return {
            counter: function(ss) {
              var Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                qs = Ms.title,
                Ps = void 0 === qs ? null : qs,
                as = Ms.classes,
                Ys = void 0 === as ? [] : as,
                bs = Ms.attributes,
                gs = void 0 === bs ? {} : bs,
                Fs = Ms.styles,
                Xs = void 0 === Fs ? {} : Fs;
              return sP({
                type: "counter",
                content: ss
              }, (function() {
                return Nq("beforeDOMElementCreation", {
                    content: ss,
                    params: Ms
                  }),
                  function(ss) {
                    var Ms = ss.content,
                      qs = ss.extra,
                      Ps = vs(vs({}, qs.attributes), {}, {
                        class: qs.classes.join(" ")
                      }),
                      as = mM(qs.styles);
                    as.length > 0 && (Ps.style = as);
                    var Ys = [];
                    return Ys.push({
                      tag: "span",
                      attributes: Ps,
                      children: [Ms]
                    }), Ys
                  }({
                    content: ss.toString(),
                    title: Ps,
                    extra: {
                      attributes: gs,
                      styles: Xs,
                      classes: ["".concat(eM.cssPrefix, "-layers-counter")].concat(zs(Ys))
                    }
                  })
              }))
            }
          }
        }
      },
      LP = {
        mixout: function() {
          return {
            text: function(ss) {
              var Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                qs = Ms.transform,
                Ps = void 0 === qs ? uM : qs,
                as = Ms.classes,
                Ys = void 0 === as ? [] : as,
                bs = Ms.attributes,
                gs = void 0 === bs ? {} : bs,
                Fs = Ms.styles,
                Xs = void 0 === Fs ? {} : Fs;
              return sP({
                type: "text",
                content: ss
              }, (function() {
                return Nq("beforeDOMElementCreation", {
                  content: ss,
                  params: Ms
                }), qP({
                  content: ss,
                  transform: vs(vs({}, uM), Ps),
                  extra: {
                    attributes: gs,
                    styles: Xs,
                    classes: ["".concat(eM.cssPrefix, "-layers-text")].concat(zs(Ys))
                  }
                })
              }))
            }
          }
        },
        provides: function(ss) {
          ss.generateLayersText = function(ss, Ms) {
            var qs = Ms.transform,
              Ps = Ms.extra,
              as = null,
              Ys = null;
            if (Hs) {
              var bs = parseInt(getComputedStyle(ss).fontSize, 10),
                gs = ss.getBoundingClientRect();
              as = gs.width / bs, Ys = gs.height / bs
            }
            return Promise.resolve([ss, qP({
              content: ss.innerHTML,
              width: as,
              height: Ys,
              transform: qs,
              extra: Ps,
              watchable: !0
            })])
          }
        }
      },
      TP = new RegExp('"', "ug"),
      lP = [1105920, 1112319],
      AP = vs(vs(vs(vs({}, {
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
      fP = Object.keys(AP).reduce((function(ss, Ms) {
        return ss[Ms.toLowerCase()] = AP[Ms], ss
      }), {}),
      RP = Object.keys(fP).reduce((function(ss, Ms) {
        var qs = fP[Ms];
        return ss[Ms] = qs[900] || zs(Object.entries(qs))[0][1], ss
      }), {});

    function yP(ss, Ms) {
      var qs = "".concat("data-fa-pseudo-element-pending").concat(Ms.replace(":", "-"));
      return new Promise((function(Ps, as) {
        if (null !== ss.getAttribute(qs)) return Ps();
        var Ys = wM(ss.children).filter((function(ss) {
            return ss.getAttribute(tM) === Ms
          }))[0],
          bs = Ws.getComputedStyle(ss, Ms),
          gs = bs.getPropertyValue("font-family"),
          Fs = gs.match(TM),
          Xs = bs.getPropertyValue("font-weight"),
          ds = bs.getPropertyValue("content");
        if (Ys && !Fs) return ss.removeChild(Ys), Ps();
        if (Fs && "none" !== ds && "" !== ds) {
          var os = bs.getPropertyValue("content"),
            Bs = function(ss, Ms) {
              var qs = ss.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Ps = parseInt(Ms),
                as = isNaN(Ps) ? "normal" : Ps;
              return (fP[qs] || {})[as] || RP[qs]
            }(gs, Xs),
            Os = function(ss) {
              return oq(zs(ss.replace(TP, ""))[0] || "")
            }(os),
            is = Fs[0].startsWith("FontAwesome"),
            Ds = function(ss) {
              var Ms = ss.getPropertyValue("font-feature-settings").includes("ss01"),
                qs = ss.getPropertyValue("content").replace(TP, ""),
                Ps = qs.codePointAt(0),
                as = Ps >= lP[0] && Ps <= lP[1],
                Ys = 2 === qs.length && qs[0] === qs[1];
              return as || Ys || Ms
            }(bs),
            ts = Hq(Bs, Os),
            Gs = ts;
          if (is) {
            var Zs = function(ss) {
              var Ms = Wq[ss],
                qs = Hq("fas", ss);
              return Ms || (qs ? {
                prefix: "fas",
                iconName: qs
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Os);
            Zs.iconName && Zs.prefix && (ts = Zs.iconName, Bs = Zs.prefix)
          }
          if (!ts || Ds || Ys && Ys.getAttribute(GM) === Bs && Ys.getAttribute(ZM) === Gs) Ps();
          else {
            ss.setAttribute(qs, Gs), Ys && ss.removeChild(Ys);
            var Us = {
                iconName: null,
                prefix: null,
                transform: uM,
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
              Qs = Us.extra;
            Qs.attributes[tM] = Ms, bP(ts, Bs).then((function(as) {
              var Ys = MP(vs(vs({}, Us), {}, {
                  icons: {
                    main: as,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Bs,
                  iconName: Gs,
                  extra: Qs,
                  watchable: !0
                })),
                bs = Es.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Ms ? ss.insertBefore(bs, ss.firstChild) : ss.appendChild(bs), bs.outerHTML = Ys.map((function(ss) {
                return zq(ss)
              })).join("\n"), ss.removeAttribute(qs), Ps()
            })).catch(as)
          }
        } else Ps()
      }))
    }

    function CP(ss) {
      return Promise.all([yP(ss, "::before"), yP(ss, "::after")])
    }

    function eP(ss) {
      return ss.parentNode !== document.head && !~QM.indexOf(ss.tagName.toUpperCase()) && !ss.getAttribute(tM) && (!ss.parentNode || "svg" !== ss.parentNode.tagName)
    }
    var hP = function(ss) {
        return !!ss && WM.some((function(Ms) {
          return ss.includes(Ms)
        }))
      },
      NP = function(ss) {
        if (!ss) return [];
        var Ms = new Set,
          qs = ss.split(/,(?![^()]*\))/).map((function(ss) {
            return ss.trim()
          }));
        qs = qs.flatMap((function(ss) {
          return ss.includes("(") ? ss : ss.split(",").map((function(ss) {
            return ss.trim()
          }))
        }));
        var Ps, as = Ys(qs);
        try {
          for (as.s(); !(Ps = as.n()).done;) {
            var bs = Ps.value;
            if (hP(bs)) {
              var gs = WM.reduce((function(ss, Ms) {
                return ss.replace(Ms, "")
              }), bs);
              "" !== gs && "*" !== gs && Ms.add(gs)
            }
          }
        } catch (vs) {
          as.e(vs)
        } finally {
          as.f()
        }
        return Ms
      };

    function uP(ss) {
      if (ps) {
        var Ms;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Ms = ss;
        else if (eM.searchPseudoElementsFullScan) Ms = ss.querySelectorAll("*");
        else {
          var qs, Ps = new Set,
            as = Ys(document.styleSheets);
          try {
            for (as.s(); !(qs = as.n()).done;) {
              var bs = qs.value;
              try {
                var gs, vs = Ys(bs.cssRules);
                try {
                  for (vs.s(); !(gs = vs.n()).done;) {
                    var Fs, zs = gs.value,
                      Xs = Ys(NP(zs.selectorText));
                    try {
                      for (Xs.s(); !(Fs = Xs.n()).done;) {
                        var ds = Fs.value;
                        Ps.add(ds)
                      }
                    } catch (Bs) {
                      Xs.e(Bs)
                    } finally {
                      Xs.f()
                    }
                  }
                } catch (Bs) {
                  vs.e(Bs)
                } finally {
                  vs.f()
                }
              } catch (Os) {
                eM.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(bs.href, " (").concat(Os.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Bs) {
            as.e(Bs)
          } finally {
            as.f()
          }
          if (!Ps.size) return;
          var os = Array.from(Ps).join(", ");
          try {
            Ms = ss.querySelectorAll(os)
          } catch (is) {}
        }
        return new Promise((function(ss, qs) {
          var Ps = wM(Ms).filter(eP).map(CP),
            as = XP("searchPseudoElements");
          ZP(), Promise.all(Ps).then((function() {
            as(), UP(), ss()
          })).catch((function() {
            as(), UP(), qs()
          }))
        }))
      }
    }
    var VP = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ss) {
              return ss.pseudoElementsCallback = uP, ss
            }
          }
        },
        provides: function(ss) {
          ss.pseudoElements2svg = function(ss) {
            var Ms = ss.node,
              qs = void 0 === Ms ? Es : Ms;
            eM.searchPseudoElements && uP(qs)
          }
        }
      },
      wP = !1,
      rP = function(ss) {
        return ss.toLowerCase().split(" ").reduce((function(ss, Ms) {
          var qs = Ms.toLowerCase().split("-"),
            Ps = qs[0],
            as = qs.slice(1).join("-");
          if (Ps && "h" === as) return ss.flipX = !0, ss;
          if (Ps && "v" === as) return ss.flipY = !0, ss;
          if (as = parseFloat(as), isNaN(as)) return ss;
          switch (Ps) {
            case "grow":
              ss.size = ss.size + as;
              break;
            case "shrink":
              ss.size = ss.size - as;
              break;
            case "left":
              ss.x = ss.x - as;
              break;
            case "right":
              ss.x = ss.x + as;
              break;
            case "up":
              ss.y = ss.y - as;
              break;
            case "down":
              ss.y = ss.y + as;
              break;
            case "rotate":
              ss.rotate = ss.rotate + as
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
      jP = {
        mixout: function() {
          return {
            parse: {
              transform: function(ss) {
                return rP(ss)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ss, Ms) {
              var qs = Ms.getAttribute("data-fa-transform");
              return qs && (ss.transform = rP(qs)), ss
            }
          }
        },
        provides: function(ss) {
          ss.generateAbstractTransformGrouping = function(ss) {
            var Ms = ss.main,
              qs = ss.transform,
              Ps = ss.containerWidth,
              as = ss.iconWidth,
              Ys = {
                transform: "translate(".concat(Ps / 2, " 256)")
              },
              bs = "translate(".concat(32 * qs.x, ", ").concat(32 * qs.y, ") "),
              gs = "scale(".concat(qs.size / 16 * (qs.flipX ? -1 : 1), ", ").concat(qs.size / 16 * (qs.flipY ? -1 : 1), ") "),
              Fs = "rotate(".concat(qs.rotate, " 0 0)"),
              zs = {
                outer: Ys,
                inner: {
                  transform: "".concat(bs, " ").concat(gs, " ").concat(Fs)
                },
                path: {
                  transform: "translate(".concat(as / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: vs({}, zs.outer),
              children: [{
                tag: "g",
                attributes: vs({}, zs.inner),
                children: [{
                  tag: Ms.icon.tag,
                  children: Ms.icon.children,
                  attributes: vs(vs({}, Ms.icon.attributes), zs.path)
                }]
              }]
            }
          }
        }
      },
      mP = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function sa(ss) {
      var Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ss.attributes && (ss.attributes.fill || Ms) && (ss.attributes.fill = "black"), ss
    }
    var Ma = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ss, Ms) {
              var qs = Ms.getAttribute("data-fa-mask"),
                Ps = qs ? Tq(qs.split(" ").map((function(ss) {
                  return ss.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Ps.prefix || (Ps.prefix = Iq()), ss.mask = Ps, ss.maskId = Ms.getAttribute("data-fa-mask-id"), ss
            }
          }
        },
        provides: function(ss) {
          ss.generateAbstractMask = function(ss) {
            var Ms, qs = ss.children,
              Ps = ss.attributes,
              as = ss.main,
              Ys = ss.mask,
              bs = ss.maskId,
              gs = ss.transform,
              Fs = as.width,
              zs = as.icon,
              Xs = Ys.width,
              ds = Ys.icon,
              os = function(ss) {
                var Ms = ss.transform,
                  qs = ss.containerWidth,
                  Ps = ss.iconWidth,
                  as = {
                    transform: "translate(".concat(qs / 2, " 256)")
                  },
                  Ys = "translate(".concat(32 * Ms.x, ", ").concat(32 * Ms.y, ") "),
                  bs = "scale(".concat(Ms.size / 16 * (Ms.flipX ? -1 : 1), ", ").concat(Ms.size / 16 * (Ms.flipY ? -1 : 1), ") "),
                  gs = "rotate(".concat(Ms.rotate, " 0 0)");
                return {
                  outer: as,
                  inner: {
                    transform: "".concat(Ys, " ").concat(bs, " ").concat(gs)
                  },
                  path: {
                    transform: "translate(".concat(Ps / 2 * -1, " -256)")
                  }
                }
              }({
                transform: gs,
                containerWidth: Xs,
                iconWidth: Fs
              }),
              Bs = {
                tag: "rect",
                attributes: vs(vs({}, mP), {}, {
                  fill: "white"
                })
              },
              Os = zs.children ? {
                children: zs.children.map(sa)
              } : {},
              is = {
                tag: "g",
                attributes: vs({}, os.inner),
                children: [sa(vs({
                  tag: zs.tag,
                  attributes: vs(vs({}, zs.attributes), os.path)
                }, Os))]
              },
              Ds = {
                tag: "g",
                attributes: vs({}, os.outer),
                children: [is]
              },
              ts = "mask-".concat(bs || VM()),
              Gs = "clip-".concat(bs || VM()),
              Zs = {
                tag: "mask",
                attributes: vs(vs({}, mP), {}, {
                  id: ts,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Bs, Ds]
              },
              Us = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Gs
                  },
                  children: (Ms = ds, "g" === Ms.tag ? Ms.children : [Ms])
                }, Zs]
              };
            return qs.push(Us, {
              tag: "rect",
              attributes: vs({
                fill: "currentColor",
                "clip-path": "url(#".concat(Gs, ")"),
                mask: "url(#".concat(ts, ")")
              }, mP)
            }), {
              children: qs,
              attributes: Ps
            }
          }
        }
      },
      qa = {
        provides: function(ss) {
          var Ms = !1;
          Ws.matchMedia && (Ms = Ws.matchMedia("(prefers-reduced-motion: reduce)").matches), ss.missingIconAbstract = function() {
            var ss = [],
              qs = {
                fill: "currentColor"
              },
              Ps = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ss.push({
              tag: "path",
              attributes: vs(vs({}, qs), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var as = vs(vs({}, Ps), {}, {
                attributeName: "opacity"
              }),
              Ys = {
                tag: "circle",
                attributes: vs(vs({}, qs), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Ms || Ys.children.push({
              tag: "animate",
              attributes: vs(vs({}, Ps), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: vs(vs({}, as), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ss.push(Ys), ss.push({
              tag: "path",
              attributes: vs(vs({}, qs), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Ms ? [] : [{
                tag: "animate",
                attributes: vs(vs({}, as), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Ms || ss.push({
              tag: "path",
              attributes: vs(vs({}, qs), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: vs(vs({}, as), {}, {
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
    ! function(ss, Ms) {
      var qs = Ms.mixoutsTo;
      Rq = ss, yq = {}, Object.keys(Cq).forEach((function(ss) {
        -1 === eq.indexOf(ss) && delete Cq[ss]
      })), Rq.forEach((function(ss) {
        var Ms = ss.mixout ? ss.mixout() : {};
        if (Object.keys(Ms).forEach((function(ss) {
            "function" === typeof Ms[ss] && (qs[ss] = Ms[ss]), "object" === ds(Ms[ss]) && Object.keys(Ms[ss]).forEach((function(Ps) {
              qs[ss] || (qs[ss] = {}), qs[ss][Ps] = Ms[ss][Ps]
            }))
          })), ss.hooks) {
          var Ps = ss.hooks();
          Object.keys(Ps).forEach((function(ss) {
            yq[ss] || (yq[ss] = []), yq[ss].push(Ps[ss])
          }))
        }
        ss.provides && ss.provides(Cq)
      }))
    }([aq, IP, kP, xP, LP, VP, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              ZP(), wP = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            WP(hq("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            QP && QP.disconnect()
          },
          watch: function(ss) {
            var Ms = ss.observeMutationsRoot;
            wP ? UP() : WP(hq("mutationObserverCallbacks", {
              observeMutationsRoot: Ms
            }))
          }
        }
      }
    }, jP, Ma, qa, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ss, Ms) {
            var qs = Ms.getAttribute("data-fa-symbol"),
              Ps = null !== qs && ("" === qs || qs);
            return ss.symbol = Ps, ss
          }
        }
      }
    }], {
      mixoutsTo: jq
    });
    var Pa = jq.noAuto,
      aa = jq.config,
      Ya = jq.library,
      ba = jq.dom,
      ga = jq.parse,
      va = jq.findIconDefinition,
      Fa = jq.toHtml,
      za = jq.icon,
      Xa = jq.layer,
      da = jq.text,
      oa = jq.counter
  },
  8478: ss => {
    ss.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);