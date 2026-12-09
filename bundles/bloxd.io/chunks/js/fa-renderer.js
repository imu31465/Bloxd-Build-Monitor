/*! For license information please see 8wx45.fa-renderer.85ce4066.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  9123: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      FontAwesomeIcon: () => Dt
    });
    var Lt = ht(9121),
      Rt = ht(7300),
      At = ht.n(Rt),
      bt = ht(64);

    function Ut(tt, pt) {
      (null == pt || pt > tt.length) && (pt = tt.length);
      for (var ht = 0, Lt = Array(pt); ht < pt; ht++) Lt[ht] = tt[ht];
      return Lt
    }

    function Gt(tt, pt, ht) {
      return (pt = function(tt) {
        var pt = function(tt, pt) {
          if ("object" != typeof tt || !tt) return tt;
          var ht = tt[Symbol.toPrimitive];
          if (void 0 !== ht) {
            var Lt = ht.call(tt, pt || "default");
            if ("object" != typeof Lt) return Lt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === pt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == typeof pt ? pt : pt + ""
      }(pt)) in tt ? Object.defineProperty(tt, pt, {
        value: ht,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[pt] = ht, tt
    }

    function et(tt, pt) {
      var ht = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var Lt = Object.getOwnPropertySymbols(tt);
        pt && (Lt = Lt.filter((function(pt) {
          return Object.getOwnPropertyDescriptor(tt, pt).enumerable
        }))), ht.push.apply(ht, Lt)
      }
      return ht
    }

    function kt(tt) {
      for (var pt = 1; pt < arguments.length; pt++) {
        var ht = null != arguments[pt] ? arguments[pt] : {};
        pt % 2 ? et(Object(ht), !0).forEach((function(pt) {
          Gt(tt, pt, ht[pt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(ht)) : et(Object(ht)).forEach((function(pt) {
          Object.defineProperty(tt, pt, Object.getOwnPropertyDescriptor(ht, pt))
        }))
      }
      return tt
    }

    function mt(tt, pt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, pt) {
        var ht = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != ht) {
          var Lt, Rt, At, bt, Ut = [],
            Gt = !0,
            et = !1;
          try {
            if (At = (ht = ht.call(tt)).next, 0 === pt) {
              if (Object(ht) !== ht) return;
              Gt = !1
            } else
              for (; !(Gt = (Lt = At.call(ht)).done) && (Ut.push(Lt.value), Ut.length !== pt); Gt = !0);
          } catch (tt) {
            et = !0, Rt = tt
          } finally {
            try {
              if (!Gt && null != ht.return && (bt = ht.return(), Object(bt) !== bt)) return
            } finally {
              if (et) throw Rt
            }
          }
          return Ut
        }
      }(tt, pt) || rt(tt, pt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Tt(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return Ut(tt)
      }(tt) || function(tt) {
        if ("undefined" != typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || rt(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ot(tt) {
      return Ot = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Ot(tt)
    }

    function rt(tt, pt) {
      if (tt) {
        if ("string" == typeof tt) return Ut(tt, pt);
        var ht = {}.toString.call(tt).slice(8, -1);
        return "Object" === ht && tt.constructor && (ht = tt.constructor.name), "Map" === ht || "Set" === ht ? Array.from(tt) : "Arguments" === ht || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ht) ? Ut(tt, pt) : void 0
      }
    }
    var ft;
    try {
      var Kt = ht(9130);
      ft = Kt.version
    } catch (Ct) {
      ft = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function it(tt) {
      var pt = tt.beat,
        ht = tt.fade,
        Lt = tt.beatFade,
        Rt = tt.bounce,
        At = tt.shake,
        bt = tt.flash,
        Ut = tt.spin,
        et = tt.spinPulse,
        kt = tt.spinReverse,
        Tt = tt.pulse,
        Ot = tt.fixedWidth,
        rt = tt.inverse,
        Kt = tt.border,
        it = tt.listItem,
        qt = tt.flip,
        ot = tt.size,
        It = tt.rotation,
        Qt = tt.pull,
        Yt = tt.swapOpacity,
        Bt = tt.rotateBy,
        Dt = tt.widthAuto,
        Mt = function(tt, pt) {
          for (var ht = mt(tt.split("-"), 2), Lt = ht[0], Rt = ht[1], At = mt(pt.split("-"), 2), bt = At[0], Ut = At[1], Gt = Lt.split("."), et = bt.split("."), kt = 0; kt < Math.max(Gt.length, et.length); kt++) {
            var Tt = Gt[kt] || "0",
              Ot = et[kt] || "0",
              rt = parseInt(Tt, 10),
              ft = parseInt(Ot, 10);
            if (rt !== ft) return rt > ft
          }
          for (var Kt = 0; Kt < Math.max(Gt.length, et.length); Kt++) {
            var it = Gt[Kt] || "0",
              qt = et[Kt] || "0";
            if (it !== qt && it.length !== qt.length) return it.length < qt.length
          }
          return !(Rt && !Ut)
        }(ft, "7.0.0"),
        Ct = Gt(Gt(Gt(Gt(Gt(Gt({
          "fa-beat": pt,
          "fa-fade": ht,
          "fa-beat-fade": Lt,
          "fa-bounce": Rt,
          "fa-shake": At,
          "fa-flash": bt,
          "fa-spin": Ut,
          "fa-spin-reverse": kt,
          "fa-spin-pulse": et,
          "fa-pulse": Tt,
          "fa-fw": Ot,
          "fa-inverse": rt,
          "fa-border": Kt,
          "fa-li": it,
          "fa-flip": !0 === qt,
          "fa-flip-horizontal": "horizontal" === qt || "both" === qt,
          "fa-flip-vertical": "vertical" === qt || "both" === qt
        }, "fa-".concat(ot), "undefined" !== typeof ot && null !== ot), "fa-rotate-".concat(It), "undefined" !== typeof It && null !== It && 0 !== It), "fa-pull-".concat(Qt), "undefined" !== typeof Qt && null !== Qt), "fa-swap-opacity", Yt), "fa-rotate-by", Mt && Bt), "fa-width-auto", Mt && Dt);
      return Object.keys(Ct).map((function(tt) {
        return Ct[tt] ? tt : null
      })).filter((function(tt) {
        return tt
      }))
    }

    function qt(tt) {
      return pt = tt, (pt -= 0) === pt ? tt : (tt = tt.replace(/[\-_\s]+(.)?/g, (function(tt, pt) {
        return pt ? pt.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + tt.substr(1);
      var pt
    }
    var ot = ["style"];
    var It = !1;
    try {
      It = !0
    } catch (Ct) {}

    function Qt(tt) {
      return tt && "object" === Ot(tt) && tt.prefix && tt.iconName && tt.icon ? tt : Lt.parse.icon ? Lt.parse.icon(tt) : null === tt ? null : tt && "object" === Ot(tt) && tt.prefix && tt.iconName ? tt : Array.isArray(tt) && 2 === tt.length ? {
        prefix: tt[0],
        iconName: tt[1]
      } : "string" === typeof tt ? {
        prefix: "fas",
        iconName: tt
      } : void 0
    }

    function Yt(tt, pt) {
      return Array.isArray(pt) && pt.length > 0 || !Array.isArray(pt) && pt ? Gt({}, tt, pt) : {}
    }
    var Bt = {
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
      Dt = bt.forwardRef((function(tt, pt) {
        var ht = kt(kt({}, Bt), tt),
          Rt = ht.icon,
          At = ht.mask,
          bt = ht.symbol,
          Ut = ht.className,
          Gt = ht.title,
          et = ht.titleId,
          mt = ht.maskId,
          Ot = Qt(Rt),
          rt = Yt("classes", [].concat(Tt(it(ht)), Tt((Ut || "").split(" ")))),
          ft = Yt("transform", "string" === typeof ht.transform ? Lt.parse.transform(ht.transform) : ht.transform),
          Kt = Yt("mask", Qt(At)),
          qt = (0, Lt.icon)(Ot, kt(kt(kt(kt({}, rt), ft), Kt), {}, {
            symbol: bt,
            title: Gt,
            titleId: et,
            maskId: mt
          }));
        if (!qt) return function() {
          var tt;
          !It && console && "function" === typeof console.error && (tt = console).error.apply(tt, arguments)
        }("Could not find icon", Ot), null;
        var ot = qt.abstract,
          Dt = {
            ref: pt
          };
        return Object.keys(ht).forEach((function(tt) {
          Bt.hasOwnProperty(tt) || (Dt[tt] = ht[tt])
        })), Mt(ot[0], Dt)
      }));
    Dt.displayName = "FontAwesomeIcon", Dt.propTypes = {
      beat: At().bool,
      border: At().bool,
      beatFade: At().bool,
      bounce: At().bool,
      className: At().string,
      fade: At().bool,
      flash: At().bool,
      mask: At().oneOfType([At().object, At().array, At().string]),
      maskId: At().string,
      fixedWidth: At().bool,
      inverse: At().bool,
      flip: At().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: At().oneOfType([At().object, At().array, At().string]),
      listItem: At().bool,
      pull: At().oneOf(["right", "left"]),
      pulse: At().bool,
      rotation: At().oneOf([0, 90, 180, 270]),
      rotateBy: At().bool,
      shake: At().bool,
      size: At().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: At().bool,
      spinPulse: At().bool,
      spinReverse: At().bool,
      symbol: At().oneOfType([At().bool, At().string]),
      title: At().string,
      titleId: At().string,
      transform: At().oneOfType([At().string, At().object]),
      swapOpacity: At().bool,
      widthAuto: At().bool
    };
    var Mt = function tt(pt, ht) {
      var Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof ht) return ht;
      var Rt = (ht.children || []).map((function(ht) {
          return tt(pt, ht)
        })),
        At = Object.keys(ht.attributes || {}).reduce((function(tt, pt) {
          var Lt = ht.attributes[pt];
          switch (pt) {
            case "class":
              tt.attrs.className = Lt, delete ht.attributes.class;
              break;
            case "style":
              tt.attrs.style = Lt.split(";").map((function(tt) {
                return tt.trim()
              })).filter((function(tt) {
                return tt
              })).reduce((function(tt, pt) {
                var ht, Lt = pt.indexOf(":"),
                  Rt = qt(pt.slice(0, Lt)),
                  At = pt.slice(Lt + 1).trim();
                return Rt.startsWith("webkit") ? tt[(ht = Rt, ht.charAt(0).toUpperCase() + ht.slice(1))] = At : tt[Rt] = At, tt
              }), {});
              break;
            default:
              0 === pt.indexOf("aria-") || 0 === pt.indexOf("data-") ? tt.attrs[pt.toLowerCase()] = Lt : tt.attrs[qt(pt)] = Lt
          }
          return tt
        }), {
          attrs: {}
        }),
        bt = Lt.style,
        Ut = void 0 === bt ? {} : bt,
        Gt = function(tt, pt) {
          if (null == tt) return {};
          var ht, Lt, Rt = function(tt, pt) {
            if (null == tt) return {};
            var ht = {};
            for (var Lt in tt)
              if ({}.hasOwnProperty.call(tt, Lt)) {
                if (-1 !== pt.indexOf(Lt)) continue;
                ht[Lt] = tt[Lt]
              } return ht
          }(tt, pt);
          if (Object.getOwnPropertySymbols) {
            var At = Object.getOwnPropertySymbols(tt);
            for (Lt = 0; Lt < At.length; Lt++) ht = At[Lt], -1 === pt.indexOf(ht) && {}.propertyIsEnumerable.call(tt, ht) && (Rt[ht] = tt[ht])
          }
          return Rt
        }(Lt, ot);
      return At.attrs.style = kt(kt({}, At.attrs.style), Ut), pt.apply(void 0, [ht.tag, kt(kt({}, At.attrs), Gt)].concat(Tt(Rt)))
    }.bind(null, bt.createElement)
  },
  7302: (tt, pt, ht) => {
    var Lt = ht(7307);

    function Rt() {}

    function At() {}
    At.resetWarningCache = Rt, tt.exports = function() {
      function tt(tt, pt, ht, Rt, At, bt) {
        if (bt !== Lt) {
          var Ut = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ut.name = "Invariant Violation", Ut
        }
      }

      function pt() {
        return tt
      }
      tt.isRequired = tt;
      var ht = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: pt,
        element: tt,
        elementType: tt,
        instanceOf: pt,
        node: tt,
        objectOf: pt,
        oneOf: pt,
        oneOfType: pt,
        shape: pt,
        exact: pt,
        checkPropTypes: At,
        resetWarningCache: Rt
      };
      return ht.PropTypes = ht, ht
    }
  },
  7300: (tt, pt, ht) => {
    tt.exports = ht(7302)()
  },
  7307: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9121: (tt, pt, ht) => {
    function Lt(tt, pt) {
      (null == pt || pt > tt.length) && (pt = tt.length);
      for (var ht = 0, Lt = Array(pt); ht < pt; ht++) Lt[ht] = tt[ht];
      return Lt
    }

    function Rt(tt, pt) {
      for (var ht = 0; ht < pt.length; ht++) {
        var Lt = pt[ht];
        Lt.enumerable = Lt.enumerable || !1, Lt.configurable = !0, "value" in Lt && (Lt.writable = !0), Object.defineProperty(tt, mt(Lt.key), Lt)
      }
    }

    function At(tt, pt) {
      var ht = "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
      if (!ht) {
        if (Array.isArray(tt) || (ht = Ot(tt)) || pt && tt && "number" == typeof tt.length) {
          ht && (tt = ht);
          var Lt = 0,
            Rt = function() {};
          return {
            s: Rt,
            n: function() {
              return Lt >= tt.length ? {
                done: !0
              } : {
                done: !1,
                value: tt[Lt++]
              }
            },
            e: function(tt) {
              throw tt
            },
            f: Rt
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var At, bt = !0,
        Ut = !1;
      return {
        s: function() {
          ht = ht.call(tt)
        },
        n: function() {
          var tt = ht.next();
          return bt = tt.done, tt
        },
        e: function(tt) {
          Ut = !0, At = tt
        },
        f: function() {
          try {
            bt || null == ht.return || ht.return()
          } finally {
            if (Ut) throw At
          }
        }
      }
    }

    function bt(tt, pt, ht) {
      return (pt = mt(pt)) in tt ? Object.defineProperty(tt, pt, {
        value: ht,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[pt] = ht, tt
    }

    function Ut(tt, pt) {
      var ht = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var Lt = Object.getOwnPropertySymbols(tt);
        pt && (Lt = Lt.filter((function(pt) {
          return Object.getOwnPropertyDescriptor(tt, pt).enumerable
        }))), ht.push.apply(ht, Lt)
      }
      return ht
    }

    function Gt(tt) {
      for (var pt = 1; pt < arguments.length; pt++) {
        var ht = null != arguments[pt] ? arguments[pt] : {};
        pt % 2 ? Ut(Object(ht), !0).forEach((function(pt) {
          bt(tt, pt, ht[pt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(ht)) : Ut(Object(ht)).forEach((function(pt) {
          Object.defineProperty(tt, pt, Object.getOwnPropertyDescriptor(ht, pt))
        }))
      }
      return tt
    }

    function et(tt, pt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, pt) {
        var ht = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != ht) {
          var Lt, Rt, At, bt, Ut = [],
            Gt = !0,
            et = !1;
          try {
            if (At = (ht = ht.call(tt)).next, 0 === pt) {
              if (Object(ht) !== ht) return;
              Gt = !1
            } else
              for (; !(Gt = (Lt = At.call(ht)).done) && (Ut.push(Lt.value), Ut.length !== pt); Gt = !0);
          } catch (tt) {
            et = !0, Rt = tt
          } finally {
            try {
              if (!Gt && null != ht.return && (bt = ht.return(), Object(bt) !== bt)) return
            } finally {
              if (et) throw Rt
            }
          }
          return Ut
        }
      }(tt, pt) || Ot(tt, pt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kt(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return Lt(tt)
      }(tt) || function(tt) {
        if ("undefined" != typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || Ot(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mt(tt) {
      var pt = function(tt, pt) {
        if ("object" != typeof tt || !tt) return tt;
        var ht = tt[Symbol.toPrimitive];
        if (void 0 !== ht) {
          var Lt = ht.call(tt, pt || "default");
          if ("object" != typeof Lt) return Lt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === pt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == typeof pt ? pt : pt + ""
    }

    function Tt(tt) {
      return Tt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Tt(tt)
    }

    function Ot(tt, pt) {
      if (tt) {
        if ("string" == typeof tt) return Lt(tt, pt);
        var ht = {}.toString.call(tt).slice(8, -1);
        return "Object" === ht && tt.constructor && (ht = tt.constructor.name), "Map" === ht || "Set" === ht ? Array.from(tt) : "Arguments" === ht || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ht) ? Lt(tt, pt) : void 0
      }
    }
    ht.r(pt), ht.d(pt, {
      api: () => Sh,
      config: () => RR,
      counter: () => OR,
      dom: () => bR,
      findIconDefinition: () => GR,
      icon: () => kR,
      layer: () => mR,
      library: () => AR,
      noAuto: () => LR,
      parse: () => UR,
      text: () => TR,
      toHtml: () => eR
    });
    var rt = function() {},
      ft = {},
      Kt = {},
      it = null,
      qt = {
        mark: rt,
        measure: rt
      };
    try {
      "undefined" !== typeof window && (ft = window), "undefined" !== typeof document && (Kt = document), "undefined" !== typeof MutationObserver && (it = MutationObserver), "undefined" !== typeof performance && (qt = performance)
    } catch (wt) {}
    var ot, It, Qt = (ft.navigator || {}).userAgent,
      Yt = void 0 === Qt ? "" : Qt,
      Bt = ft,
      Dt = Kt,
      Mt = it,
      Ct = qt,
      jt = (Bt.document, !!Dt.documentElement && !!Dt.head && "function" === typeof Dt.addEventListener && "function" === typeof Dt.createElement),
      lt = ~Yt.indexOf("MSIE") || ~Yt.indexOf("Trident/"),
      Xt = {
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
      st = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      dt = "classic",
      Wt = "duotone",
      ut = "sharp",
      Pt = "sharp-duotone",
      gt = "chisel",
      Ft = "etch",
      nt = "graphite",
      vt = "jelly",
      Zt = "jelly-duo",
      yt = "jelly-fill",
      Nt = "notdog",
      wt = "notdog-duo",
      xt = "slab",
      Ht = "slab-press",
      Vt = "thumbprint",
      ct = "utility",
      zt = "utility-duo",
      Et = "utility-fill",
      St = "whiteboard",
      Jt = [dt, Wt, ut, Pt, gt, Ft, nt, vt, Zt, yt, Nt, wt, xt, Ht, Vt, ct, zt, Et, St],
      tp = (bt(bt(bt(bt(bt(bt(bt(bt(bt(bt(ot = {}, dt, "Classic"), Wt, "Duotone"), ut, "Sharp"), Pt, "Sharp Duotone"), gt, "Chisel"), Ft, "Etch"), nt, "Graphite"), vt, "Jelly"), Zt, "Jelly Duo"), yt, "Jelly Fill"), bt(bt(bt(bt(bt(bt(bt(bt(bt(ot, Nt, "Notdog"), wt, "Notdog Duo"), xt, "Slab"), Ht, "Slab Press"), Vt, "Thumbprint"), ct, "Utility"), zt, "Utility Duo"), Et, "Utility Fill"), St, "Whiteboard"), new Map([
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
      pp = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      hp = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Lp = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Rp = (bt(bt({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Ap = {
        "kit-duotone": "fakd"
      },
      bp = "duotone-group",
      Up = "swap-opacity",
      Gp = "primary",
      ep = "secondary",
      kp = (bt(bt(bt(bt(bt(bt(bt(bt(bt(bt(It = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), bt(bt(bt(bt(bt(bt(bt(bt(bt(It, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), bt(bt({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      mp = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      Tp = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      Op = Tp.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      rp = [].concat(kt(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", bp, Up, Gp, ep]).concat(Tp.map((function(tt) {
        return "".concat(tt, "x")
      }))).concat(Op.map((function(tt) {
        return "w-".concat(tt)
      }))),
      fp = "___FONT_AWESOME___",
      Kp = "svg-inline--fa",
      ip = "data-fa-i2svg",
      qp = "data-fa-pseudo-element",
      op = "data-prefix",
      Ip = "data-icon",
      Qp = "fontawesome-i2svg",
      Yp = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Bp = ["::before", "::after", ":before", ":after"],
      Dp = function() {
        try {
          return !0
        } catch (tt) {
          return !1
        }
      }();

    function Mp(tt) {
      return new Proxy(tt, {
        get: function(tt, pt) {
          return pt in tt ? tt[pt] : tt[dt]
        }
      })
    }
    var Cp = Gt({}, Xt);
    Cp[dt] = Gt(Gt(Gt(Gt({}, {
      "fa-duotone": "duotone"
    }), Xt[dt]), hp), Lp);
    var jp = Mp(Cp),
      lp = Gt({}, {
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
    lp[dt] = Gt(Gt(Gt(Gt({}, {
      duotone: "fad"
    }), lp[dt]), Rp), Ap);
    var Xp = Mp(lp),
      sp = Gt({}, kp);
    sp[dt] = Gt(Gt({}, sp[dt]), {
      fak: "fa-kit"
    });
    var dp = Mp(sp),
      Wp = Gt({}, {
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
    Wp[dt] = Gt(Gt({}, Wp[dt]), {
      "fa-kit": "fak"
    });
    Mp(Wp);
    var Pp = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      gp = "fa-layers-text",
      Fp = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      np = (Mp(Gt({}, {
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
      vp = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      Zp = [].concat(kt(["kit"]), kt(rp)),
      yp = Bt.FontAwesomeConfig || {};
    if (Dt && "function" === typeof Dt.querySelector) {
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
      ].forEach((function(tt) {
        var pt = et(tt, 2),
          ht = pt[0],
          Lt = pt[1],
          Rt = function(tt) {
            return "" === tt || "false" !== tt && ("true" === tt || tt)
          }(function(tt) {
            var pt = Dt.querySelector("script[" + tt + "]");
            if (pt) return pt.getAttribute(tt)
          }(ht));
        void 0 !== Rt && null !== Rt && (yp[Lt] = Rt)
      }))
    }
    var Np = {
      styleDefault: "solid",
      familyDefault: dt,
      cssPrefix: "fa",
      replacementClass: Kp,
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
    yp.familyPrefix && (yp.cssPrefix = yp.familyPrefix);
    var wp = Gt(Gt({}, Np), yp);
    wp.autoReplaceSvg || (wp.observeMutations = !1);
    var xp = {};
    Object.keys(Np).forEach((function(tt) {
      Object.defineProperty(xp, tt, {
        enumerable: !0,
        set: function(pt) {
          wp[tt] = pt, Hp.forEach((function(tt) {
            return tt(xp)
          }))
        },
        get: function() {
          return wp[tt]
        }
      })
    })), Object.defineProperty(xp, "familyPrefix", {
      enumerable: !0,
      set: function(tt) {
        wp.cssPrefix = tt, Hp.forEach((function(tt) {
          return tt(xp)
        }))
      },
      get: function() {
        return wp.cssPrefix
      }
    }), Bt.FontAwesomeConfig = xp;
    var Hp = [];
    var Vp = 16,
      cp = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function zp() {
      for (var tt = 12, pt = ""; tt-- > 0;) pt += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return pt
    }

    function ap(tt) {
      for (var pt = [], ht = (tt || []).length >>> 0; ht--;) pt[ht] = tt[ht];
      return pt
    }

    function Ep(tt) {
      return tt.classList ? ap(tt.classList) : (tt.getAttribute("class") || "").split(" ").filter((function(tt) {
        return tt
      }))
    }

    function Sp(tt) {
      return "".concat(tt).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Jp(tt) {
      return Object.keys(tt || {}).reduce((function(pt, ht) {
        return pt + "".concat(ht, ": ").concat(tt[ht].trim(), ";")
      }), "")
    }

    function th(tt) {
      return tt.size !== cp.size || tt.x !== cp.x || tt.y !== cp.y || tt.rotate !== cp.rotate || tt.flipX || tt.flipY
    }

    function ph() {
      var tt = "fa",
        pt = Kp,
        ht = xp.cssPrefix,
        Lt = xp.replacementClass,
        Rt = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (ht !== tt || Lt !== pt) {
        var At = new RegExp("\\.".concat(tt, "\\-"), "g"),
          bt = new RegExp("\\--".concat(tt, "\\-"), "g"),
          Ut = new RegExp("\\.".concat(pt), "g");
        Rt = Rt.replace(At, ".".concat(ht, "-")).replace(bt, "--".concat(ht, "-")).replace(Ut, ".".concat(Lt))
      }
      return Rt
    }
    var hh = !1;

    function Lh() {
      xp.autoAddCss && !hh && (! function(tt) {
        if (tt && jt) {
          var pt = Dt.createElement("style");
          pt.setAttribute("type", "text/css"), pt.innerHTML = tt;
          for (var ht = Dt.head.childNodes, Lt = null, Rt = ht.length - 1; Rt > -1; Rt--) {
            var At = ht[Rt],
              bt = (At.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(bt) > -1 && (Lt = At)
          }
          Dt.head.insertBefore(pt, Lt)
        }
      }(ph()), hh = !0)
    }
    var Rh = {
        mixout: function() {
          return {
            dom: {
              css: ph,
              insertCss: Lh
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Lh()
            },
            beforeI2svg: function() {
              Lh()
            }
          }
        }
      },
      Ah = Bt || {};
    Ah[fp] || (Ah[fp] = {}), Ah[fp].styles || (Ah[fp].styles = {}), Ah[fp].hooks || (Ah[fp].hooks = {}), Ah[fp].shims || (Ah[fp].shims = []);
    var bh = Ah[fp],
      Uh = [],
      Gh = function() {
        Dt.removeEventListener("DOMContentLoaded", Gh), eh = 1, Uh.map((function(tt) {
          return tt()
        }))
      },
      eh = !1;

    function kh(tt) {
      var pt = tt.tag,
        ht = tt.attributes,
        Lt = void 0 === ht ? {} : ht,
        Rt = tt.children,
        At = void 0 === Rt ? [] : Rt;
      return "string" === typeof tt ? Sp(tt) : "<".concat(pt, " ").concat(function(tt) {
        return Object.keys(tt || {}).reduce((function(pt, ht) {
          return pt + "".concat(ht, '="').concat(Sp(tt[ht]), '" ')
        }), "").trim()
      }(Lt), ">").concat(At.map(kh).join(""), "</").concat(pt, ">")
    }

    function mh(tt, pt, ht) {
      if (tt && tt[pt] && tt[pt][ht]) return {
        prefix: pt,
        iconName: ht,
        icon: tt[pt][ht]
      }
    }
    jt && ((eh = (Dt.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Dt.readyState)) || Dt.addEventListener("DOMContentLoaded", Gh));
    var Th = function(tt, pt, ht, Lt) {
      var Rt, At, bt, Ut = Object.keys(tt),
        Gt = Ut.length,
        et = void 0 !== Lt ? function(tt, pt) {
          return function(ht, Lt, Rt, At) {
            return tt.call(pt, ht, Lt, Rt, At)
          }
        }(pt, Lt) : pt;
      for (void 0 === ht ? (Rt = 1, bt = tt[Ut[0]]) : (Rt = 0, bt = ht); Rt < Gt; Rt++) bt = et(bt, tt[At = Ut[Rt]], At, tt);
      return bt
    };

    function Oh(tt) {
      return 1 !== kt(tt).length ? null : tt.codePointAt(0).toString(16)
    }

    function rh(tt) {
      return Object.keys(tt).reduce((function(pt, ht) {
        var Lt = tt[ht];
        return !!Lt.icon ? pt[Lt.iconName] = Lt.icon : pt[ht] = Lt, pt
      }), {})
    }

    function fh(tt, pt) {
      var ht = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Lt = void 0 !== ht && ht,
        Rt = rh(pt);
      "function" !== typeof bh.hooks.addPack || Lt ? bh.styles[tt] = Gt(Gt({}, bh.styles[tt] || {}), Rt) : bh.hooks.addPack(tt, rh(pt)), "fas" === tt && fh("fa", pt)
    }
    var Kh = bh.styles,
      ih = bh.shims,
      qh = Object.keys(dp),
      oh = qh.reduce((function(tt, pt) {
        return tt[pt] = Object.keys(dp[pt]), tt
      }), {}),
      Ih = null,
      Qh = {},
      Yh = {},
      Bh = {},
      Dh = {},
      Mh = {};

    function Ch(tt, pt) {
      var ht, Lt = pt.split("-"),
        Rt = Lt[0],
        At = Lt.slice(1).join("-");
      return Rt !== tt || "" === At || (ht = At, ~Zp.indexOf(ht)) ? null : At
    }
    var jh, lh = function() {
      var tt = function(tt) {
        return Th(Kh, (function(pt, ht, Lt) {
          return pt[Lt] = Th(ht, tt, {}), pt
        }), {})
      };
      Qh = tt((function(tt, pt, ht) {
        (pt[3] && (tt[pt[3]] = ht), pt[2]) && pt[2].filter((function(tt) {
          return "number" === typeof tt
        })).forEach((function(pt) {
          tt[pt.toString(16)] = ht
        }));
        return tt
      })), Yh = tt((function(tt, pt, ht) {
        (tt[ht] = ht, pt[2]) && pt[2].filter((function(tt) {
          return "string" === typeof tt
        })).forEach((function(pt) {
          tt[pt] = ht
        }));
        return tt
      })), Mh = tt((function(tt, pt, ht) {
        var Lt = pt[2];
        return tt[ht] = ht, Lt.forEach((function(pt) {
          tt[pt] = ht
        })), tt
      }));
      var pt = "far" in Kh || xp.autoFetchSvg,
        ht = Th(ih, (function(tt, ht) {
          var Lt = ht[0],
            Rt = ht[1],
            At = ht[2];
          return "far" !== Rt || pt || (Rt = "fas"), "string" === typeof Lt && (tt.names[Lt] = {
            prefix: Rt,
            iconName: At
          }), "number" === typeof Lt && (tt.unicodes[Lt.toString(16)] = {
            prefix: Rt,
            iconName: At
          }), tt
        }), {
          names: {},
          unicodes: {}
        });
      Bh = ht.names, Dh = ht.unicodes, Ih = uh(xp.styleDefault, {
        family: xp.familyDefault
      })
    };

    function Xh(tt, pt) {
      return (Qh[tt] || {})[pt]
    }

    function sh(tt, pt) {
      return (Mh[tt] || {})[pt]
    }

    function dh(tt) {
      return Bh[tt] || {
        prefix: null,
        iconName: null
      }
    }

    function Wh() {
      return Ih
    }
    jh = function(tt) {
      Ih = uh(tt.styleDefault, {
        family: xp.familyDefault
      })
    }, Hp.push(jh), lh();

    function uh(tt) {
      var pt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        ht = void 0 === pt ? dt : pt,
        Lt = jp[ht][tt];
      if (ht === Wt && !tt) return "fad";
      var Rt = Xp[ht][tt] || Xp[ht][Lt],
        At = tt in bh.styles ? tt : null;
      return Rt || At || null
    }

    function Ph(tt) {
      return tt.sort().filter((function(tt, pt, ht) {
        return ht.indexOf(tt) === pt
      }))
    }
    var gh = mp.concat(pp);

    function Fh(tt) {
      var pt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        ht = void 0 !== pt && pt,
        Lt = null,
        Rt = Ph(tt.filter((function(tt) {
          return gh.includes(tt)
        }))),
        At = Ph(tt.filter((function(tt) {
          return !gh.includes(tt)
        }))),
        bt = et(Rt.filter((function(tt) {
          return Lt = tt, !st.includes(tt)
        })), 1)[0],
        Ut = void 0 === bt ? null : bt,
        kt = function(tt) {
          var pt = dt,
            ht = qh.reduce((function(tt, pt) {
              return tt[pt] = "".concat(xp.cssPrefix, "-").concat(pt), tt
            }), {});
          return Jt.forEach((function(Lt) {
            (tt.includes(ht[Lt]) || tt.some((function(tt) {
              return oh[Lt].includes(tt)
            }))) && (pt = Lt)
          })), pt
        }(Rt),
        mt = Gt(Gt({}, function(tt) {
          var pt = [],
            ht = null;
          return tt.forEach((function(tt) {
            var Lt = Ch(xp.cssPrefix, tt);
            Lt ? ht = Lt : tt && pt.push(tt)
          })), {
            iconName: ht,
            rest: pt
          }
        }(At)), {}, {
          prefix: uh(Ut, {
            family: kt
          })
        });
      return Gt(Gt(Gt({}, mt), function(tt) {
        var pt = tt.values,
          ht = tt.family,
          Lt = tt.canonical,
          Rt = tt.givenPrefix,
          At = void 0 === Rt ? "" : Rt,
          bt = tt.styles,
          Ut = void 0 === bt ? {} : bt,
          Gt = tt.config,
          et = void 0 === Gt ? {} : Gt,
          kt = ht === Wt,
          mt = pt.includes("fa-duotone") || pt.includes("fad"),
          Tt = "duotone" === et.familyDefault,
          Ot = "fad" === Lt.prefix || "fa-duotone" === Lt.prefix;
        !kt && (mt || Tt || Ot) && (Lt.prefix = "fad");
        (pt.includes("fa-brands") || pt.includes("fab")) && (Lt.prefix = "fab");
        if (!Lt.prefix && nh.includes(ht)) {
          if (Object.keys(Ut).find((function(tt) {
              return vh.includes(tt)
            })) || et.autoFetchSvg) {
            var rt = tp.get(ht).defaultShortPrefixId;
            Lt.prefix = rt, Lt.iconName = sh(Lt.prefix, Lt.iconName) || Lt.iconName
          }
        }
        "fa" !== Lt.prefix && "fa" !== At || (Lt.prefix = Wh() || "fas");
        return Lt
      }({
        values: tt,
        family: kt,
        styles: Kh,
        config: xp,
        canonical: mt,
        givenPrefix: Lt
      })), function(tt, pt, ht) {
        var Lt = ht.prefix,
          Rt = ht.iconName;
        if (tt || !Lt || !Rt) return {
          prefix: Lt,
          iconName: Rt
        };
        var At = "fa" === pt ? dh(Rt) : {},
          bt = sh(Lt, Rt);
        Rt = At.iconName || bt || Rt, "far" !== (Lt = At.prefix || Lt) || Kh.far || !Kh.fas || xp.autoFetchSvg || (Lt = "fas");
        return {
          prefix: Lt,
          iconName: Rt
        }
      }(ht, Lt, mt))
    }
    var nh = Jt.filter((function(tt) {
        return tt !== dt || tt !== Wt
      })),
      vh = Object.keys(kp).filter((function(tt) {
        return tt !== dt
      })).map((function(tt) {
        return Object.keys(kp[tt])
      })).flat();
    var Zh = function() {
        return function(tt, pt, ht) {
          return pt && Rt(tt.prototype, pt), ht && Rt(tt, ht), Object.defineProperty(tt, "prototype", {
            writable: !1
          }), tt
        }((function tt() {
          ! function(tt, pt) {
            if (!(tt instanceof pt)) throw new TypeError("Cannot call a class as a function")
          }(this, tt), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var tt = this, pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
            var Rt = ht.reduce(this._pullDefinitions, {});
            Object.keys(Rt).forEach((function(pt) {
              tt.definitions[pt] = Gt(Gt({}, tt.definitions[pt] || {}), Rt[pt]), fh(pt, Rt[pt]);
              var ht = dp[dt][pt];
              ht && fh(ht, Rt[pt]), lh()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(tt, pt) {
            var ht = pt.prefix && pt.iconName && pt.icon ? {
              0: pt
            } : pt;
            return Object.keys(ht).map((function(pt) {
              var Lt = ht[pt],
                Rt = Lt.prefix,
                At = Lt.iconName,
                bt = Lt.icon,
                Ut = bt[2];
              tt[Rt] || (tt[Rt] = {}), Ut.length > 0 && Ut.forEach((function(pt) {
                "string" === typeof pt && (tt[Rt][pt] = bt)
              })), tt[Rt][At] = bt
            })), tt
          }
        }])
      }(),
      yh = [],
      Nh = {},
      wh = {},
      xh = Object.keys(wh);

    function Hh(tt, pt) {
      for (var ht = arguments.length, Lt = new Array(ht > 2 ? ht - 2 : 0), Rt = 2; Rt < ht; Rt++) Lt[Rt - 2] = arguments[Rt];
      return (Nh[tt] || []).forEach((function(tt) {
        pt = tt.apply(null, [pt].concat(Lt))
      })), pt
    }

    function Vh(tt) {
      for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
      (Nh[tt] || []).forEach((function(tt) {
        tt.apply(null, ht)
      }))
    }

    function ch() {
      var tt = arguments[0],
        pt = Array.prototype.slice.call(arguments, 1);
      return wh[tt] ? wh[tt].apply(null, pt) : void 0
    }

    function zh(tt) {
      "fa" === tt.prefix && (tt.prefix = "fas");
      var pt = tt.iconName,
        ht = tt.prefix || Wh();
      if (pt) return pt = sh(ht, pt) || pt, mh(ah.definitions, ht, pt) || mh(bh.styles, ht, pt)
    }
    var ah = new Zh,
      Eh = {
        i2svg: function() {
          var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return jt ? (Vh("beforeI2svg", tt), ch("pseudoElements2svg", tt), ch("i2svg", tt)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var tt, pt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ht = pt.autoReplaceSvgRoot;
          !1 === xp.autoReplaceSvg && (xp.autoReplaceSvg = !0), xp.observeMutations = !0, tt = function() {
            Jh({
              autoReplaceSvgRoot: ht
            }), Vh("watch", pt)
          }, jt && (eh ? setTimeout(tt, 0) : Uh.push(tt))
        }
      },
      Sh = {
        noAuto: function() {
          xp.autoReplaceSvg = !1, xp.observeMutations = !1, Vh("noAuto")
        },
        config: xp,
        dom: Eh,
        parse: {
          icon: function(tt) {
            if (null === tt) return null;
            if ("object" === Tt(tt) && tt.prefix && tt.iconName) return {
              prefix: tt.prefix,
              iconName: sh(tt.prefix, tt.iconName) || tt.iconName
            };
            if (Array.isArray(tt) && 2 === tt.length) {
              var pt = 0 === tt[1].indexOf("fa-") ? tt[1].slice(3) : tt[1],
                ht = uh(tt[0]);
              return {
                prefix: ht,
                iconName: sh(ht, pt) || pt
              }
            }
            if ("string" === typeof tt && (tt.indexOf("".concat(xp.cssPrefix, "-")) > -1 || tt.match(Pp))) {
              var Lt = Fh(tt.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Lt.prefix || Wh(),
                iconName: sh(Lt.prefix, Lt.iconName) || Lt.iconName
              }
            }
            if ("string" === typeof tt) {
              var Rt = Wh();
              return {
                prefix: Rt,
                iconName: sh(Rt, tt) || tt
              }
            }
          }
        },
        library: ah,
        findIconDefinition: zh,
        toHtml: kh
      },
      Jh = function() {
        var tt = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          pt = void 0 === tt ? Dt : tt;
        (Object.keys(bh.styles).length > 0 || xp.autoFetchSvg) && jt && xp.autoReplaceSvg && Sh.dom.i2svg({
          node: pt
        })
      };

    function tL(tt, pt) {
      return Object.defineProperty(tt, "abstract", {
        get: pt
      }), Object.defineProperty(tt, "html", {
        get: function() {
          return tt.abstract.map((function(tt) {
            return kh(tt)
          }))
        }
      }), Object.defineProperty(tt, "node", {
        get: function() {
          if (jt) {
            var pt = Dt.createElement("div");
            return pt.innerHTML = tt.html, pt.children
          }
        }
      }), tt
    }

    function pL(tt) {
      var pt = tt.icons,
        ht = pt.main,
        Lt = pt.mask,
        Rt = tt.prefix,
        At = tt.iconName,
        bt = tt.transform,
        Ut = tt.symbol,
        et = tt.maskId,
        kt = tt.extra,
        mt = tt.watchable,
        Tt = void 0 !== mt && mt,
        Ot = Lt.found ? Lt : ht,
        rt = Ot.width,
        ft = Ot.height,
        Kt = [xp.replacementClass, At ? "".concat(xp.cssPrefix, "-").concat(At) : ""].filter((function(tt) {
          return -1 === kt.classes.indexOf(tt)
        })).filter((function(tt) {
          return "" !== tt || !!tt
        })).concat(kt.classes).join(" "),
        it = {
          children: [],
          attributes: Gt(Gt({}, kt.attributes), {}, {
            "data-prefix": Rt,
            "data-icon": At,
            class: Kt,
            role: kt.attributes.role || "img",
            viewBox: "0 0 ".concat(rt, " ").concat(ft)
          })
        };
      (function(tt) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(pt) {
          return pt in tt
        }))
      })(kt.attributes) || kt.attributes["aria-hidden"] || (it.attributes["aria-hidden"] = "true"), Tt && (it.attributes[ip] = "");
      var qt = Gt(Gt({}, it), {}, {
          prefix: Rt,
          iconName: At,
          main: ht,
          mask: Lt,
          maskId: et,
          transform: bt,
          symbol: Ut,
          styles: Gt({}, kt.styles)
        }),
        ot = Lt.found && ht.found ? ch("generateAbstractMask", qt) || {
          children: [],
          attributes: {}
        } : ch("generateAbstractIcon", qt) || {
          children: [],
          attributes: {}
        },
        It = ot.children,
        Qt = ot.attributes;
      return qt.children = It, qt.attributes = Qt, Ut ? function(tt) {
        var pt = tt.prefix,
          ht = tt.iconName,
          Lt = tt.children,
          Rt = tt.attributes,
          At = tt.symbol,
          bt = !0 === At ? "".concat(pt, "-").concat(xp.cssPrefix, "-").concat(ht) : At;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Gt(Gt({}, Rt), {}, {
              id: bt
            }),
            children: Lt
          }]
        }]
      }(qt) : function(tt) {
        var pt = tt.children,
          ht = tt.main,
          Lt = tt.mask,
          Rt = tt.attributes,
          At = tt.styles,
          bt = tt.transform;
        if (th(bt) && ht.found && !Lt.found) {
          var Ut = {
            x: ht.width / ht.height / 2,
            y: .5
          };
          Rt.style = Jp(Gt(Gt({}, At), {}, {
            "transform-origin": "".concat(Ut.x + bt.x / 16, "em ").concat(Ut.y + bt.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Rt,
          children: pt
        }]
      }(qt)
    }

    function hL(tt) {
      var pt = tt.content,
        ht = tt.width,
        Lt = tt.height,
        Rt = tt.transform,
        At = tt.extra,
        bt = tt.watchable,
        Ut = void 0 !== bt && bt,
        et = Gt(Gt({}, At.attributes), {}, {
          class: At.classes.join(" ")
        });
      Ut && (et[ip] = "");
      var kt = Gt({}, At.styles);
      th(Rt) && (kt.transform = function(tt) {
        var pt = tt.transform,
          ht = tt.width,
          Lt = void 0 === ht ? 16 : ht,
          Rt = tt.height,
          At = void 0 === Rt ? 16 : Rt,
          bt = tt.startCentered,
          Ut = void 0 !== bt && bt,
          Gt = "";
        return Gt += Ut && lt ? "translate(".concat(pt.x / Vp - Lt / 2, "em, ").concat(pt.y / Vp - At / 2, "em) ") : Ut ? "translate(calc(-50% + ".concat(pt.x / Vp, "em), calc(-50% + ").concat(pt.y / Vp, "em)) ") : "translate(".concat(pt.x / Vp, "em, ").concat(pt.y / Vp, "em) "), Gt += "scale(".concat(pt.size / Vp * (pt.flipX ? -1 : 1), ", ").concat(pt.size / Vp * (pt.flipY ? -1 : 1), ") "), Gt + "rotate(".concat(pt.rotate, "deg) ")
      }({
        transform: Rt,
        startCentered: !0,
        width: ht,
        height: Lt
      }), kt["-webkit-transform"] = kt.transform);
      var mt = Jp(kt);
      mt.length > 0 && (et.style = mt);
      var Tt = [];
      return Tt.push({
        tag: "span",
        attributes: et,
        children: [pt]
      }), Tt
    }
    var LL = bh.styles;

    function RL(tt) {
      var pt = tt[0],
        ht = tt[1],
        Lt = et(tt.slice(4), 1)[0];
      return {
        found: !0,
        width: pt,
        height: ht,
        icon: Array.isArray(Lt) ? {
          tag: "g",
          attributes: {
            class: "".concat(xp.cssPrefix, "-").concat(vp.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(xp.cssPrefix, "-").concat(vp.SECONDARY),
              fill: "currentColor",
              d: Lt[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(xp.cssPrefix, "-").concat(vp.PRIMARY),
              fill: "currentColor",
              d: Lt[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Lt
          }
        }
      }
    }
    var AL = {
      found: !1,
      width: 512,
      height: 512
    };

    function bL(tt, pt) {
      var ht = pt;
      return "fa" === pt && null !== xp.styleDefault && (pt = Wh()), new Promise((function(Lt, Rt) {
        if ("fa" === ht) {
          var At = dh(tt) || {};
          tt = At.iconName || tt, pt = At.prefix || pt
        }
        if (tt && pt && LL[pt] && LL[pt][tt]) return Lt(RL(LL[pt][tt]));
        ! function(tt, pt) {
          Dp || xp.showMissingIcons || !tt || console.error('Icon with name "'.concat(tt, '" and prefix "').concat(pt, '" is missing.'))
        }(tt, pt), Lt(Gt(Gt({}, AL), {}, {
          icon: xp.showMissingIcons && tt && ch("missingIconAbstract") || {}
        }))
      }))
    }
    var UL = function() {},
      GL = xp.measurePerformance && Ct && Ct.mark && Ct.measure ? Ct : {
        mark: UL,
        measure: UL
      },
      eL = 'FA "7.2.0"',
      kL = function(tt) {
        GL.mark("".concat(eL, " ").concat(tt, " ends")), GL.measure("".concat(eL, " ").concat(tt), "".concat(eL, " ").concat(tt, " begins"), "".concat(eL, " ").concat(tt, " ends"))
      },
      mL = function(tt) {
        return GL.mark("".concat(eL, " ").concat(tt, " begins")),
          function() {
            return kL(tt)
          }
      },
      TL = function() {};

    function OL(tt) {
      return "string" === typeof(tt.getAttribute ? tt.getAttribute(ip) : null)
    }

    function rL(tt) {
      return Dt.createElementNS("http://www.w3.org/2000/svg", tt)
    }

    function fL(tt) {
      return Dt.createElement(tt)
    }

    function KL(tt) {
      var pt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        ht = void 0 === pt ? "svg" === tt.tag ? rL : fL : pt;
      if ("string" === typeof tt) return Dt.createTextNode(tt);
      var Lt = ht(tt.tag);
      return Object.keys(tt.attributes || []).forEach((function(pt) {
        Lt.setAttribute(pt, tt.attributes[pt])
      })), (tt.children || []).forEach((function(tt) {
        Lt.appendChild(KL(tt, {
          ceFn: ht
        }))
      })), Lt
    }
    var iL = {
      replace: function(tt) {
        var pt = tt[0];
        if (pt.parentNode)
          if (tt[1].forEach((function(tt) {
              pt.parentNode.insertBefore(KL(tt), pt)
            })), null === pt.getAttribute(ip) && xp.keepOriginalSource) {
            var ht = Dt.createComment(function(tt) {
              var pt = " ".concat(tt.outerHTML, " ");
              return "".concat(pt, "Font Awesome fontawesome.com ")
            }(pt));
            pt.parentNode.replaceChild(ht, pt)
          } else pt.remove()
      },
      nest: function(tt) {
        var pt = tt[0],
          ht = tt[1];
        if (~Ep(pt).indexOf(xp.replacementClass)) return iL.replace(tt);
        var Lt = new RegExp("".concat(xp.cssPrefix, "-.*"));
        if (delete ht[0].attributes.id, ht[0].attributes.class) {
          var Rt = ht[0].attributes.class.split(" ").reduce((function(tt, pt) {
            return pt === xp.replacementClass || pt.match(Lt) ? tt.toSvg.push(pt) : tt.toNode.push(pt), tt
          }), {
            toNode: [],
            toSvg: []
          });
          ht[0].attributes.class = Rt.toSvg.join(" "), 0 === Rt.toNode.length ? pt.removeAttribute("class") : pt.setAttribute("class", Rt.toNode.join(" "))
        }
        var At = ht.map((function(tt) {
          return kh(tt)
        })).join("\n");
        pt.setAttribute(ip, ""), pt.innerHTML = At
      }
    };

    function qL(tt) {
      tt()
    }

    function oL(tt, pt) {
      var ht = "function" === typeof pt ? pt : TL;
      if (0 === tt.length) ht();
      else {
        var Lt = qL;
        "async" === xp.mutateApproach && (Lt = Bt.requestAnimationFrame || qL), Lt((function() {
          var pt = !0 === xp.autoReplaceSvg ? iL.replace : iL[xp.autoReplaceSvg] || iL.replace,
            Lt = mL("mutate");
          tt.map(pt), Lt(), ht()
        }))
      }
    }
    var IL = !1;

    function QL() {
      IL = !0
    }

    function YL() {
      IL = !1
    }
    var BL = null;

    function DL(tt) {
      if (Mt && xp.observeMutations) {
        var pt = tt.treeCallback,
          ht = void 0 === pt ? TL : pt,
          Lt = tt.nodeCallback,
          Rt = void 0 === Lt ? TL : Lt,
          At = tt.pseudoElementsCallback,
          bt = void 0 === At ? TL : At,
          Ut = tt.observeMutationsRoot,
          Gt = void 0 === Ut ? Dt : Ut;
        BL = new Mt((function(tt) {
          if (!IL) {
            var pt = Wh();
            ap(tt).forEach((function(tt) {
              if ("childList" === tt.type && tt.addedNodes.length > 0 && !OL(tt.addedNodes[0]) && (xp.searchPseudoElements && bt(tt.target), ht(tt.target)), "attributes" === tt.type && tt.target.parentNode && xp.searchPseudoElements && bt([tt.target], !0), "attributes" === tt.type && OL(tt.target) && ~np.indexOf(tt.attributeName))
                if ("class" === tt.attributeName && function(tt) {
                    var pt = tt.getAttribute ? tt.getAttribute(op) : null,
                      ht = tt.getAttribute ? tt.getAttribute(Ip) : null;
                    return pt && ht
                  }(tt.target)) {
                  var Lt = Fh(Ep(tt.target)),
                    At = Lt.prefix,
                    Ut = Lt.iconName;
                  tt.target.setAttribute(op, At || pt), Ut && tt.target.setAttribute(Ip, Ut)
                } else(Gt = tt.target) && Gt.classList && Gt.classList.contains && Gt.classList.contains(xp.replacementClass) && Rt(tt.target);
              var Gt
            }))
          }
        })), jt && BL.observe(Gt, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function ML(tt) {
      var pt, ht, Lt = tt.getAttribute("data-prefix"),
        Rt = tt.getAttribute("data-icon"),
        At = void 0 !== tt.innerText ? tt.innerText.trim() : "",
        bt = Fh(Ep(tt));
      return bt.prefix || (bt.prefix = Wh()), Lt && Rt && (bt.prefix = Lt, bt.iconName = Rt), bt.iconName && bt.prefix || (bt.prefix && At.length > 0 && (bt.iconName = (pt = bt.prefix, ht = tt.innerText, (Yh[pt] || {})[ht] || Xh(bt.prefix, Oh(tt.innerText)))), !bt.iconName && xp.autoFetchSvg && tt.firstChild && tt.firstChild.nodeType === Node.TEXT_NODE && (bt.iconName = tt.firstChild.data)), bt
    }

    function CL(tt) {
      var pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        ht = ML(tt),
        Lt = ht.iconName,
        Rt = ht.prefix,
        At = ht.rest,
        bt = function(tt) {
          return ap(tt.attributes).reduce((function(tt, pt) {
            return "class" !== tt.name && "style" !== tt.name && (tt[pt.name] = pt.value), tt
          }), {})
        }(tt),
        Ut = Hh("parseNodeAttributes", {}, tt),
        et = pt.styleParser ? function(tt) {
          var pt = tt.getAttribute("style"),
            ht = [];
          return pt && (ht = pt.split(";").reduce((function(tt, pt) {
            var ht = pt.split(":"),
              Lt = ht[0],
              Rt = ht.slice(1);
            return Lt && Rt.length > 0 && (tt[Lt] = Rt.join(":").trim()), tt
          }), {})), ht
        }(tt) : [];
      return Gt({
        iconName: Lt,
        prefix: Rt,
        transform: cp,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: At,
          styles: et,
          attributes: bt
        }
      }, Ut)
    }
    var jL = bh.styles;

    function lL(tt) {
      var pt = "nest" === xp.autoReplaceSvg ? CL(tt, {
        styleParser: !1
      }) : CL(tt);
      return ~pt.extra.classes.indexOf(gp) ? ch("generateLayersText", tt, pt) : ch("generateSvgReplacementMutation", tt, pt)
    }

    function XL(tt) {
      var pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!jt) return Promise.resolve();
      var ht = Dt.documentElement.classList,
        Lt = function(tt) {
          return ht.add("".concat(Qp, "-").concat(tt))
        },
        Rt = function(tt) {
          return ht.remove("".concat(Qp, "-").concat(tt))
        },
        At = xp.autoFetchSvg ? [].concat(kt(pp), kt(mp)) : st.concat(Object.keys(jL));
      At.includes("fa") || At.push("fa");
      var bt = [".".concat(gp, ":not([").concat(ip, "])")].concat(At.map((function(tt) {
        return ".".concat(tt, ":not([").concat(ip, "])")
      }))).join(", ");
      if (0 === bt.length) return Promise.resolve();
      var Ut = [];
      try {
        Ut = ap(tt.querySelectorAll(bt))
      } catch (mt) {}
      if (!(Ut.length > 0)) return Promise.resolve();
      Lt("pending"), Rt("complete");
      var Gt = mL("onTree"),
        et = Ut.reduce((function(tt, pt) {
          try {
            var ht = lL(pt);
            ht && tt.push(ht)
          } catch (mt) {
            Dp || "MissingIcon" === mt.name && console.error(mt)
          }
          return tt
        }), []);
      return new Promise((function(tt, ht) {
        Promise.all(et).then((function(ht) {
          oL(ht, (function() {
            Lt("active"), Lt("complete"), Rt("pending"), "function" === typeof pt && pt(), Gt(), tt()
          }))
        })).catch((function(tt) {
          Gt(), ht(tt)
        }))
      }))
    }

    function sL(tt) {
      var pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      lL(tt).then((function(tt) {
        tt && oL([tt], pt)
      }))
    }
    var dL = function(tt) {
        var pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ht = pt.transform,
          Lt = void 0 === ht ? cp : ht,
          Rt = pt.symbol,
          At = void 0 !== Rt && Rt,
          bt = pt.mask,
          Ut = void 0 === bt ? null : bt,
          et = pt.maskId,
          kt = void 0 === et ? null : et,
          mt = pt.classes,
          Tt = void 0 === mt ? [] : mt,
          Ot = pt.attributes,
          rt = void 0 === Ot ? {} : Ot,
          ft = pt.styles,
          Kt = void 0 === ft ? {} : ft;
        if (tt) {
          var it = tt.prefix,
            qt = tt.iconName,
            ot = tt.icon;
          return tL(Gt({
            type: "icon"
          }, tt), (function() {
            return Vh("beforeDOMElementCreation", {
              iconDefinition: tt,
              params: pt
            }), pL({
              icons: {
                main: RL(ot),
                mask: Ut ? RL(Ut.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: it,
              iconName: qt,
              transform: Gt(Gt({}, cp), Lt),
              symbol: At,
              maskId: kt,
              extra: {
                attributes: rt,
                styles: Kt,
                classes: Tt
              }
            })
          }))
        }
      },
      WL = {
        mixout: function() {
          return {
            icon: (tt = dL, function(pt) {
              var ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Lt = (pt || {}).icon ? pt : zh(pt || {}),
                Rt = ht.mask;
              return Rt && (Rt = (Rt || {}).icon ? Rt : zh(Rt || {})), tt(Lt, Gt(Gt({}, ht), {}, {
                mask: Rt
              }))
            })
          };
          var tt
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(tt) {
              return tt.treeCallback = XL, tt.nodeCallback = sL, tt
            }
          }
        },
        provides: function(tt) {
          tt.i2svg = function(tt) {
            var pt = tt.node,
              ht = void 0 === pt ? Dt : pt,
              Lt = tt.callback;
            return XL(ht, void 0 === Lt ? function() {} : Lt)
          }, tt.generateSvgReplacementMutation = function(tt, pt) {
            var ht = pt.iconName,
              Lt = pt.prefix,
              Rt = pt.transform,
              At = pt.symbol,
              bt = pt.mask,
              Ut = pt.maskId,
              Gt = pt.extra;
            return new Promise((function(pt, kt) {
              Promise.all([bL(ht, Lt), bt.iconName ? bL(bt.iconName, bt.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(bt) {
                var kt = et(bt, 2),
                  mt = kt[0],
                  Tt = kt[1];
                pt([tt, pL({
                  icons: {
                    main: mt,
                    mask: Tt
                  },
                  prefix: Lt,
                  iconName: ht,
                  transform: Rt,
                  symbol: At,
                  maskId: Ut,
                  extra: Gt,
                  watchable: !0
                })])
              })).catch(kt)
            }))
          }, tt.generateAbstractIcon = function(tt) {
            var pt, ht = tt.children,
              Lt = tt.attributes,
              Rt = tt.main,
              At = tt.transform,
              bt = Jp(tt.styles);
            return bt.length > 0 && (Lt.style = bt), th(At) && (pt = ch("generateAbstractTransformGrouping", {
              main: Rt,
              transform: At,
              containerWidth: Rt.width,
              iconWidth: Rt.width
            })), ht.push(pt || Rt.icon), {
              children: ht,
              attributes: Lt
            }
          }
        }
      },
      uL = {
        mixout: function() {
          return {
            layer: function(tt) {
              var pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                ht = pt.classes,
                Lt = void 0 === ht ? [] : ht;
              return tL({
                type: "layer"
              }, (function() {
                Vh("beforeDOMElementCreation", {
                  assembler: tt,
                  params: pt
                });
                var ht = [];
                return tt((function(tt) {
                  Array.isArray(tt) ? tt.map((function(tt) {
                    ht = ht.concat(tt.abstract)
                  })) : ht = ht.concat(tt.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(xp.cssPrefix, "-layers")].concat(kt(Lt)).join(" ")
                  },
                  children: ht
                }]
              }))
            }
          }
        }
      },
      PL = {
        mixout: function() {
          return {
            counter: function(tt) {
              var pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                ht = pt.title,
                Lt = void 0 === ht ? null : ht,
                Rt = pt.classes,
                At = void 0 === Rt ? [] : Rt,
                bt = pt.attributes,
                Ut = void 0 === bt ? {} : bt,
                et = pt.styles,
                mt = void 0 === et ? {} : et;
              return tL({
                type: "counter",
                content: tt
              }, (function() {
                return Vh("beforeDOMElementCreation", {
                    content: tt,
                    params: pt
                  }),
                  function(tt) {
                    var pt = tt.content,
                      ht = tt.extra,
                      Lt = Gt(Gt({}, ht.attributes), {}, {
                        class: ht.classes.join(" ")
                      }),
                      Rt = Jp(ht.styles);
                    Rt.length > 0 && (Lt.style = Rt);
                    var At = [];
                    return At.push({
                      tag: "span",
                      attributes: Lt,
                      children: [pt]
                    }), At
                  }({
                    content: tt.toString(),
                    title: Lt,
                    extra: {
                      attributes: Ut,
                      styles: mt,
                      classes: ["".concat(xp.cssPrefix, "-layers-counter")].concat(kt(At))
                    }
                  })
              }))
            }
          }
        }
      },
      gL = {
        mixout: function() {
          return {
            text: function(tt) {
              var pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                ht = pt.transform,
                Lt = void 0 === ht ? cp : ht,
                Rt = pt.classes,
                At = void 0 === Rt ? [] : Rt,
                bt = pt.attributes,
                Ut = void 0 === bt ? {} : bt,
                et = pt.styles,
                mt = void 0 === et ? {} : et;
              return tL({
                type: "text",
                content: tt
              }, (function() {
                return Vh("beforeDOMElementCreation", {
                  content: tt,
                  params: pt
                }), hL({
                  content: tt,
                  transform: Gt(Gt({}, cp), Lt),
                  extra: {
                    attributes: Ut,
                    styles: mt,
                    classes: ["".concat(xp.cssPrefix, "-layers-text")].concat(kt(At))
                  }
                })
              }))
            }
          }
        },
        provides: function(tt) {
          tt.generateLayersText = function(tt, pt) {
            var ht = pt.transform,
              Lt = pt.extra,
              Rt = null,
              At = null;
            if (lt) {
              var bt = parseInt(getComputedStyle(tt).fontSize, 10),
                Ut = tt.getBoundingClientRect();
              Rt = Ut.width / bt, At = Ut.height / bt
            }
            return Promise.resolve([tt, hL({
              content: tt.innerHTML,
              width: Rt,
              height: At,
              transform: ht,
              extra: Lt,
              watchable: !0
            })])
          }
        }
      },
      FL = new RegExp('"', "ug"),
      nL = [1105920, 1112319],
      vL = Gt(Gt(Gt(Gt({}, {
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
      ZL = Object.keys(vL).reduce((function(tt, pt) {
        return tt[pt.toLowerCase()] = vL[pt], tt
      }), {}),
      yL = Object.keys(ZL).reduce((function(tt, pt) {
        var ht = ZL[pt];
        return tt[pt] = ht[900] || kt(Object.entries(ht))[0][1], tt
      }), {});

    function NL(tt, pt) {
      var ht = "".concat("data-fa-pseudo-element-pending").concat(pt.replace(":", "-"));
      return new Promise((function(Lt, Rt) {
        if (null !== tt.getAttribute(ht)) return Lt();
        var At = ap(tt.children).filter((function(tt) {
            return tt.getAttribute(qp) === pt
          }))[0],
          bt = Bt.getComputedStyle(tt, pt),
          Ut = bt.getPropertyValue("font-family"),
          et = Ut.match(Fp),
          mt = bt.getPropertyValue("font-weight"),
          Tt = bt.getPropertyValue("content");
        if (At && !et) return tt.removeChild(At), Lt();
        if (et && "none" !== Tt && "" !== Tt) {
          var Ot = bt.getPropertyValue("content"),
            rt = function(tt, pt) {
              var ht = tt.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Lt = parseInt(pt),
                Rt = isNaN(Lt) ? "normal" : Lt;
              return (ZL[ht] || {})[Rt] || yL[ht]
            }(Ut, mt),
            ft = function(tt) {
              return Oh(kt(tt.replace(FL, ""))[0] || "")
            }(Ot),
            Kt = et[0].startsWith("FontAwesome"),
            it = function(tt) {
              var pt = tt.getPropertyValue("font-feature-settings").includes("ss01"),
                ht = tt.getPropertyValue("content").replace(FL, ""),
                Lt = ht.codePointAt(0),
                Rt = Lt >= nL[0] && Lt <= nL[1],
                At = 2 === ht.length && ht[0] === ht[1];
              return Rt || At || pt
            }(bt),
            qt = Xh(rt, ft),
            ot = qt;
          if (Kt) {
            var It = function(tt) {
              var pt = Dh[tt],
                ht = Xh("fas", tt);
              return pt || (ht ? {
                prefix: "fas",
                iconName: ht
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(ft);
            It.iconName && It.prefix && (qt = It.iconName, rt = It.prefix)
          }
          if (!qt || it || At && At.getAttribute(op) === rt && At.getAttribute(Ip) === ot) Lt();
          else {
            tt.setAttribute(ht, ot), At && tt.removeChild(At);
            var Qt = {
                iconName: null,
                prefix: null,
                transform: cp,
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
              Yt = Qt.extra;
            Yt.attributes[qp] = pt, bL(qt, rt).then((function(Rt) {
              var At = pL(Gt(Gt({}, Qt), {}, {
                  icons: {
                    main: Rt,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: rt,
                  iconName: ot,
                  extra: Yt,
                  watchable: !0
                })),
                bt = Dt.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === pt ? tt.insertBefore(bt, tt.firstChild) : tt.appendChild(bt), bt.outerHTML = At.map((function(tt) {
                return kh(tt)
              })).join("\n"), tt.removeAttribute(ht), Lt()
            })).catch(Rt)
          }
        } else Lt()
      }))
    }

    function wL(tt) {
      return Promise.all([NL(tt, "::before"), NL(tt, "::after")])
    }

    function xL(tt) {
      return tt.parentNode !== document.head && !~Yp.indexOf(tt.tagName.toUpperCase()) && !tt.getAttribute(qp) && (!tt.parentNode || "svg" !== tt.parentNode.tagName)
    }
    var HL = function(tt) {
        return !!tt && Bp.some((function(pt) {
          return tt.includes(pt)
        }))
      },
      VL = function(tt) {
        if (!tt) return [];
        var pt = new Set,
          ht = tt.split(/,(?![^()]*\))/).map((function(tt) {
            return tt.trim()
          }));
        ht = ht.flatMap((function(tt) {
          return tt.includes("(") ? tt : tt.split(",").map((function(tt) {
            return tt.trim()
          }))
        }));
        var Lt, Rt = At(ht);
        try {
          for (Rt.s(); !(Lt = Rt.n()).done;) {
            var bt = Lt.value;
            if (HL(bt)) {
              var Ut = Bp.reduce((function(tt, pt) {
                return tt.replace(pt, "")
              }), bt);
              "" !== Ut && "*" !== Ut && pt.add(Ut)
            }
          }
        } catch (Gt) {
          Rt.e(Gt)
        } finally {
          Rt.f()
        }
        return pt
      };

    function cL(tt) {
      if (jt) {
        var pt;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) pt = tt;
        else if (xp.searchPseudoElementsFullScan) pt = tt.querySelectorAll("*");
        else {
          var ht, Lt = new Set,
            Rt = At(document.styleSheets);
          try {
            for (Rt.s(); !(ht = Rt.n()).done;) {
              var bt = ht.value;
              try {
                var Ut, Gt = At(bt.cssRules);
                try {
                  for (Gt.s(); !(Ut = Gt.n()).done;) {
                    var et, kt = Ut.value,
                      mt = At(VL(kt.selectorText));
                    try {
                      for (mt.s(); !(et = mt.n()).done;) {
                        var Tt = et.value;
                        Lt.add(Tt)
                      }
                    } catch (rt) {
                      mt.e(rt)
                    } finally {
                      mt.f()
                    }
                  }
                } catch (rt) {
                  Gt.e(rt)
                } finally {
                  Gt.f()
                }
              } catch (ft) {
                xp.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(bt.href, " (").concat(ft.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (rt) {
            Rt.e(rt)
          } finally {
            Rt.f()
          }
          if (!Lt.size) return;
          var Ot = Array.from(Lt).join(", ");
          try {
            pt = tt.querySelectorAll(Ot)
          } catch (Kt) {}
        }
        return new Promise((function(tt, ht) {
          var Lt = ap(pt).filter(xL).map(wL),
            Rt = mL("searchPseudoElements");
          QL(), Promise.all(Lt).then((function() {
            Rt(), YL(), tt()
          })).catch((function() {
            Rt(), YL(), ht()
          }))
        }))
      }
    }
    var zL = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(tt) {
              return tt.pseudoElementsCallback = cL, tt
            }
          }
        },
        provides: function(tt) {
          tt.pseudoElements2svg = function(tt) {
            var pt = tt.node,
              ht = void 0 === pt ? Dt : pt;
            xp.searchPseudoElements && cL(ht)
          }
        }
      },
      aL = !1,
      EL = function(tt) {
        return tt.toLowerCase().split(" ").reduce((function(tt, pt) {
          var ht = pt.toLowerCase().split("-"),
            Lt = ht[0],
            Rt = ht.slice(1).join("-");
          if (Lt && "h" === Rt) return tt.flipX = !0, tt;
          if (Lt && "v" === Rt) return tt.flipY = !0, tt;
          if (Rt = parseFloat(Rt), isNaN(Rt)) return tt;
          switch (Lt) {
            case "grow":
              tt.size = tt.size + Rt;
              break;
            case "shrink":
              tt.size = tt.size - Rt;
              break;
            case "left":
              tt.x = tt.x - Rt;
              break;
            case "right":
              tt.x = tt.x + Rt;
              break;
            case "up":
              tt.y = tt.y - Rt;
              break;
            case "down":
              tt.y = tt.y + Rt;
              break;
            case "rotate":
              tt.rotate = tt.rotate + Rt
          }
          return tt
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      SL = {
        mixout: function() {
          return {
            parse: {
              transform: function(tt) {
                return EL(tt)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(tt, pt) {
              var ht = pt.getAttribute("data-fa-transform");
              return ht && (tt.transform = EL(ht)), tt
            }
          }
        },
        provides: function(tt) {
          tt.generateAbstractTransformGrouping = function(tt) {
            var pt = tt.main,
              ht = tt.transform,
              Lt = tt.containerWidth,
              Rt = tt.iconWidth,
              At = {
                transform: "translate(".concat(Lt / 2, " 256)")
              },
              bt = "translate(".concat(32 * ht.x, ", ").concat(32 * ht.y, ") "),
              Ut = "scale(".concat(ht.size / 16 * (ht.flipX ? -1 : 1), ", ").concat(ht.size / 16 * (ht.flipY ? -1 : 1), ") "),
              et = "rotate(".concat(ht.rotate, " 0 0)"),
              kt = {
                outer: At,
                inner: {
                  transform: "".concat(bt, " ").concat(Ut, " ").concat(et)
                },
                path: {
                  transform: "translate(".concat(Rt / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Gt({}, kt.outer),
              children: [{
                tag: "g",
                attributes: Gt({}, kt.inner),
                children: [{
                  tag: pt.icon.tag,
                  children: pt.icon.children,
                  attributes: Gt(Gt({}, pt.icon.attributes), kt.path)
                }]
              }]
            }
          }
        }
      },
      JL = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function tR(tt) {
      var pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return tt.attributes && (tt.attributes.fill || pt) && (tt.attributes.fill = "black"), tt
    }
    var pR = {
        hooks: function() {
          return {
            parseNodeAttributes: function(tt, pt) {
              var ht = pt.getAttribute("data-fa-mask"),
                Lt = ht ? Fh(ht.split(" ").map((function(tt) {
                  return tt.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Lt.prefix || (Lt.prefix = Wh()), tt.mask = Lt, tt.maskId = pt.getAttribute("data-fa-mask-id"), tt
            }
          }
        },
        provides: function(tt) {
          tt.generateAbstractMask = function(tt) {
            var pt, ht = tt.children,
              Lt = tt.attributes,
              Rt = tt.main,
              At = tt.mask,
              bt = tt.maskId,
              Ut = tt.transform,
              et = Rt.width,
              kt = Rt.icon,
              mt = At.width,
              Tt = At.icon,
              Ot = function(tt) {
                var pt = tt.transform,
                  ht = tt.containerWidth,
                  Lt = tt.iconWidth,
                  Rt = {
                    transform: "translate(".concat(ht / 2, " 256)")
                  },
                  At = "translate(".concat(32 * pt.x, ", ").concat(32 * pt.y, ") "),
                  bt = "scale(".concat(pt.size / 16 * (pt.flipX ? -1 : 1), ", ").concat(pt.size / 16 * (pt.flipY ? -1 : 1), ") "),
                  Ut = "rotate(".concat(pt.rotate, " 0 0)");
                return {
                  outer: Rt,
                  inner: {
                    transform: "".concat(At, " ").concat(bt, " ").concat(Ut)
                  },
                  path: {
                    transform: "translate(".concat(Lt / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Ut,
                containerWidth: mt,
                iconWidth: et
              }),
              rt = {
                tag: "rect",
                attributes: Gt(Gt({}, JL), {}, {
                  fill: "white"
                })
              },
              ft = kt.children ? {
                children: kt.children.map(tR)
              } : {},
              Kt = {
                tag: "g",
                attributes: Gt({}, Ot.inner),
                children: [tR(Gt({
                  tag: kt.tag,
                  attributes: Gt(Gt({}, kt.attributes), Ot.path)
                }, ft))]
              },
              it = {
                tag: "g",
                attributes: Gt({}, Ot.outer),
                children: [Kt]
              },
              qt = "mask-".concat(bt || zp()),
              ot = "clip-".concat(bt || zp()),
              It = {
                tag: "mask",
                attributes: Gt(Gt({}, JL), {}, {
                  id: qt,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [rt, it]
              },
              Qt = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: ot
                  },
                  children: (pt = Tt, "g" === pt.tag ? pt.children : [pt])
                }, It]
              };
            return ht.push(Qt, {
              tag: "rect",
              attributes: Gt({
                fill: "currentColor",
                "clip-path": "url(#".concat(ot, ")"),
                mask: "url(#".concat(qt, ")")
              }, JL)
            }), {
              children: ht,
              attributes: Lt
            }
          }
        }
      },
      hR = {
        provides: function(tt) {
          var pt = !1;
          Bt.matchMedia && (pt = Bt.matchMedia("(prefers-reduced-motion: reduce)").matches), tt.missingIconAbstract = function() {
            var tt = [],
              ht = {
                fill: "currentColor"
              },
              Lt = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            tt.push({
              tag: "path",
              attributes: Gt(Gt({}, ht), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Rt = Gt(Gt({}, Lt), {}, {
                attributeName: "opacity"
              }),
              At = {
                tag: "circle",
                attributes: Gt(Gt({}, ht), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return pt || At.children.push({
              tag: "animate",
              attributes: Gt(Gt({}, Lt), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Gt(Gt({}, Rt), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), tt.push(At), tt.push({
              tag: "path",
              attributes: Gt(Gt({}, ht), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: pt ? [] : [{
                tag: "animate",
                attributes: Gt(Gt({}, Rt), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), pt || tt.push({
              tag: "path",
              attributes: Gt(Gt({}, ht), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Gt(Gt({}, Rt), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: tt
            }
          }
        }
      };
    ! function(tt, pt) {
      var ht = pt.mixoutsTo;
      yh = tt, Nh = {}, Object.keys(wh).forEach((function(tt) {
        -1 === xh.indexOf(tt) && delete wh[tt]
      })), yh.forEach((function(tt) {
        var pt = tt.mixout ? tt.mixout() : {};
        if (Object.keys(pt).forEach((function(tt) {
            "function" === typeof pt[tt] && (ht[tt] = pt[tt]), "object" === Tt(pt[tt]) && Object.keys(pt[tt]).forEach((function(Lt) {
              ht[tt] || (ht[tt] = {}), ht[tt][Lt] = pt[tt][Lt]
            }))
          })), tt.hooks) {
          var Lt = tt.hooks();
          Object.keys(Lt).forEach((function(tt) {
            Nh[tt] || (Nh[tt] = []), Nh[tt].push(Lt[tt])
          }))
        }
        tt.provides && tt.provides(wh)
      }))
    }([Rh, WL, uL, PL, gL, zL, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              QL(), aL = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            DL(Hh("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            BL && BL.disconnect()
          },
          watch: function(tt) {
            var pt = tt.observeMutationsRoot;
            aL ? YL() : DL(Hh("mutationObserverCallbacks", {
              observeMutationsRoot: pt
            }))
          }
        }
      }
    }, SL, pR, hR, {
      hooks: function() {
        return {
          parseNodeAttributes: function(tt, pt) {
            var ht = pt.getAttribute("data-fa-symbol"),
              Lt = null !== ht && ("" === ht || ht);
            return tt.symbol = Lt, tt
          }
        }
      }
    }], {
      mixoutsTo: Sh
    });
    var LR = Sh.noAuto,
      RR = Sh.config,
      AR = Sh.library,
      bR = Sh.dom,
      UR = Sh.parse,
      GR = Sh.findIconDefinition,
      eR = Sh.toHtml,
      kR = Sh.icon,
      mR = Sh.layer,
      TR = Sh.text,
      OR = Sh.counter
  },
  9130: tt => {
    tt.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);