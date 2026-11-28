/*! For license information please see 2ftl9.fa-renderer.6006f670.chunk.js.LICENSE.txt */
export const id = 39;
export const ids = [39];
export const modules = {
  7728: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      FontAwesomeIcon: () => Nt
    });
    var dt = bt(7721),
      qt = bt(5896),
      Kt = bt.n(qt),
      Wt = bt(44);

    function Dt(tt, jt) {
      (null == jt || jt > tt.length) && (jt = tt.length);
      for (var bt = 0, dt = Array(jt); bt < jt; bt++) dt[bt] = tt[bt];
      return dt
    }

    function Qt(tt, jt, bt) {
      return (jt = function(tt) {
        var jt = function(tt, jt) {
          if ("object" != typeof tt || !tt) return tt;
          var bt = tt[Symbol.toPrimitive];
          if (void 0 !== bt) {
            var dt = bt.call(tt, jt || "default");
            if ("object" != typeof dt) return dt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == typeof jt ? jt : jt + ""
      }(jt)) in tt ? Object.defineProperty(tt, jt, {
        value: bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[jt] = bt, tt
    }

    function Ct(tt, jt) {
      var bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var dt = Object.getOwnPropertySymbols(tt);
        jt && (dt = dt.filter((function(jt) {
          return Object.getOwnPropertyDescriptor(tt, jt).enumerable
        }))), bt.push.apply(bt, dt)
      }
      return bt
    }

    function Jt(tt) {
      for (var jt = 1; jt < arguments.length; jt++) {
        var bt = null != arguments[jt] ? arguments[jt] : {};
        jt % 2 ? Ct(Object(bt), !0).forEach((function(jt) {
          Qt(tt, jt, bt[jt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(bt)) : Ct(Object(bt)).forEach((function(jt) {
          Object.defineProperty(tt, jt, Object.getOwnPropertyDescriptor(bt, jt))
        }))
      }
      return tt
    }

    function Vt(tt, jt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, jt) {
        var bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != bt) {
          var dt, qt, Kt, Wt, Dt = [],
            Qt = !0,
            Ct = !1;
          try {
            if (Kt = (bt = bt.call(tt)).next, 0 === jt) {
              if (Object(bt) !== bt) return;
              Qt = !1
            } else
              for (; !(Qt = (dt = Kt.call(bt)).done) && (Dt.push(dt.value), Dt.length !== jt); Qt = !0);
          } catch (tt) {
            Ct = !0, qt = tt
          } finally {
            try {
              if (!Qt && null != bt.return && (Wt = bt.return(), Object(Wt) !== Wt)) return
            } finally {
              if (Ct) throw qt
            }
          }
          return Dt
        }
      }(tt, jt) || Tt(tt, jt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pt(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return Dt(tt)
      }(tt) || function(tt) {
        if ("undefined" != typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || Tt(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function It(tt) {
      return It = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, It(tt)
    }

    function Tt(tt, jt) {
      if (tt) {
        if ("string" == typeof tt) return Dt(tt, jt);
        var bt = {}.toString.call(tt).slice(8, -1);
        return "Object" === bt && tt.constructor && (bt = tt.constructor.name), "Map" === bt || "Set" === bt ? Array.from(tt) : "Arguments" === bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bt) ? Dt(tt, jt) : void 0
      }
    }
    var nt;
    try {
      var ot = bt(7736);
      nt = ot.version
    } catch (Ot) {
      nt = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function rt(tt) {
      var jt = tt.beat,
        bt = tt.fade,
        dt = tt.beatFade,
        qt = tt.bounce,
        Kt = tt.shake,
        Wt = tt.flash,
        Dt = tt.spin,
        Ct = tt.spinPulse,
        Jt = tt.spinReverse,
        pt = tt.pulse,
        It = tt.fixedWidth,
        Tt = tt.inverse,
        ot = tt.border,
        rt = tt.listItem,
        it = tt.flip,
        Rt = tt.size,
        zt = tt.rotation,
        lt = tt.pull,
        Bt = tt.swapOpacity,
        Yt = tt.rotateBy,
        Nt = tt.widthAuto,
        vt = function(tt, jt) {
          for (var bt = Vt(tt.split("-"), 2), dt = bt[0], qt = bt[1], Kt = Vt(jt.split("-"), 2), Wt = Kt[0], Dt = Kt[1], Qt = dt.split("."), Ct = Wt.split("."), Jt = 0; Jt < Math.max(Qt.length, Ct.length); Jt++) {
            var pt = Qt[Jt] || "0",
              It = Ct[Jt] || "0",
              Tt = parseInt(pt, 10),
              nt = parseInt(It, 10);
            if (Tt !== nt) return Tt > nt
          }
          for (var ot = 0; ot < Math.max(Qt.length, Ct.length); ot++) {
            var rt = Qt[ot] || "0",
              it = Ct[ot] || "0";
            if (rt !== it && rt.length !== it.length) return rt.length < it.length
          }
          return !(qt && !Dt)
        }(nt, "7.0.0"),
        Ot = Qt(Qt(Qt(Qt(Qt(Qt({
          "fa-beat": jt,
          "fa-fade": bt,
          "fa-beat-fade": dt,
          "fa-bounce": qt,
          "fa-shake": Kt,
          "fa-flash": Wt,
          "fa-spin": Dt,
          "fa-spin-reverse": Jt,
          "fa-spin-pulse": Ct,
          "fa-pulse": pt,
          "fa-fw": It,
          "fa-inverse": Tt,
          "fa-border": ot,
          "fa-li": rt,
          "fa-flip": !0 === it,
          "fa-flip-horizontal": "horizontal" === it || "both" === it,
          "fa-flip-vertical": "vertical" === it || "both" === it
        }, "fa-".concat(Rt), "undefined" !== typeof Rt && null !== Rt), "fa-rotate-".concat(zt), "undefined" !== typeof zt && null !== zt && 0 !== zt), "fa-pull-".concat(lt), "undefined" !== typeof lt && null !== lt), "fa-swap-opacity", Bt), "fa-rotate-by", vt && Yt), "fa-width-auto", vt && Nt);
      return Object.keys(Ot).map((function(tt) {
        return Ot[tt] ? tt : null
      })).filter((function(tt) {
        return tt
      }))
    }

    function it(tt) {
      return jt = tt, (jt -= 0) === jt ? tt : (tt = tt.replace(/[\-_\s]+(.)?/g, (function(tt, jt) {
        return jt ? jt.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + tt.substr(1);
      var jt
    }
    var Rt = ["style"];
    var zt = !1;
    try {
      zt = !0
    } catch (Ot) {}

    function lt(tt) {
      return tt && "object" === It(tt) && tt.prefix && tt.iconName && tt.icon ? tt : dt.parse.icon ? dt.parse.icon(tt) : null === tt ? null : tt && "object" === It(tt) && tt.prefix && tt.iconName ? tt : Array.isArray(tt) && 2 === tt.length ? {
        prefix: tt[0],
        iconName: tt[1]
      } : "string" === typeof tt ? {
        prefix: "fas",
        iconName: tt
      } : void 0
    }

    function Bt(tt, jt) {
      return Array.isArray(jt) && jt.length > 0 || !Array.isArray(jt) && jt ? Qt({}, tt, jt) : {}
    }
    var Yt = {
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
      Nt = Wt.forwardRef((function(tt, jt) {
        var bt = Jt(Jt({}, Yt), tt),
          qt = bt.icon,
          Kt = bt.mask,
          Wt = bt.symbol,
          Dt = bt.className,
          Qt = bt.title,
          Ct = bt.titleId,
          Vt = bt.maskId,
          It = lt(qt),
          Tt = Bt("classes", [].concat(pt(rt(bt)), pt((Dt || "").split(" ")))),
          nt = Bt("transform", "string" === typeof bt.transform ? dt.parse.transform(bt.transform) : bt.transform),
          ot = Bt("mask", lt(Kt)),
          it = (0, dt.icon)(It, Jt(Jt(Jt(Jt({}, Tt), nt), ot), {}, {
            symbol: Wt,
            title: Qt,
            titleId: Ct,
            maskId: Vt
          }));
        if (!it) return function() {
          var tt;
          !zt && console && "function" === typeof console.error && (tt = console).error.apply(tt, arguments)
        }("Could not find icon", It), null;
        var Rt = it.abstract,
          Nt = {
            ref: jt
          };
        return Object.keys(bt).forEach((function(tt) {
          Yt.hasOwnProperty(tt) || (Nt[tt] = bt[tt])
        })), vt(Rt[0], Nt)
      }));
    Nt.displayName = "FontAwesomeIcon", Nt.propTypes = {
      beat: Kt().bool,
      border: Kt().bool,
      beatFade: Kt().bool,
      bounce: Kt().bool,
      className: Kt().string,
      fade: Kt().bool,
      flash: Kt().bool,
      mask: Kt().oneOfType([Kt().object, Kt().array, Kt().string]),
      maskId: Kt().string,
      fixedWidth: Kt().bool,
      inverse: Kt().bool,
      flip: Kt().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Kt().oneOfType([Kt().object, Kt().array, Kt().string]),
      listItem: Kt().bool,
      pull: Kt().oneOf(["right", "left"]),
      pulse: Kt().bool,
      rotation: Kt().oneOf([0, 90, 180, 270]),
      rotateBy: Kt().bool,
      shake: Kt().bool,
      size: Kt().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Kt().bool,
      spinPulse: Kt().bool,
      spinReverse: Kt().bool,
      symbol: Kt().oneOfType([Kt().bool, Kt().string]),
      title: Kt().string,
      titleId: Kt().string,
      transform: Kt().oneOfType([Kt().string, Kt().object]),
      swapOpacity: Kt().bool,
      widthAuto: Kt().bool
    };
    var vt = function tt(jt, bt) {
      var dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof bt) return bt;
      var qt = (bt.children || []).map((function(bt) {
          return tt(jt, bt)
        })),
        Kt = Object.keys(bt.attributes || {}).reduce((function(tt, jt) {
          var dt = bt.attributes[jt];
          switch (jt) {
            case "class":
              tt.attrs.className = dt, delete bt.attributes.class;
              break;
            case "style":
              tt.attrs.style = dt.split(";").map((function(tt) {
                return tt.trim()
              })).filter((function(tt) {
                return tt
              })).reduce((function(tt, jt) {
                var bt, dt = jt.indexOf(":"),
                  qt = it(jt.slice(0, dt)),
                  Kt = jt.slice(dt + 1).trim();
                return qt.startsWith("webkit") ? tt[(bt = qt, bt.charAt(0).toUpperCase() + bt.slice(1))] = Kt : tt[qt] = Kt, tt
              }), {});
              break;
            default:
              0 === jt.indexOf("aria-") || 0 === jt.indexOf("data-") ? tt.attrs[jt.toLowerCase()] = dt : tt.attrs[it(jt)] = dt
          }
          return tt
        }), {
          attrs: {}
        }),
        Wt = dt.style,
        Dt = void 0 === Wt ? {} : Wt,
        Qt = function(tt, jt) {
          if (null == tt) return {};
          var bt, dt, qt = function(tt, jt) {
            if (null == tt) return {};
            var bt = {};
            for (var dt in tt)
              if ({}.hasOwnProperty.call(tt, dt)) {
                if (-1 !== jt.indexOf(dt)) continue;
                bt[dt] = tt[dt]
              } return bt
          }(tt, jt);
          if (Object.getOwnPropertySymbols) {
            var Kt = Object.getOwnPropertySymbols(tt);
            for (dt = 0; dt < Kt.length; dt++) bt = Kt[dt], -1 === jt.indexOf(bt) && {}.propertyIsEnumerable.call(tt, bt) && (qt[bt] = tt[bt])
          }
          return qt
        }(dt, Rt);
      return Kt.attrs.style = Jt(Jt({}, Kt.attrs.style), Dt), jt.apply(void 0, [bt.tag, Jt(Jt({}, Kt.attrs), Qt)].concat(pt(qt)))
    }.bind(null, Wt.createElement)
  },
  5902: (tt, jt, bt) => {
    var dt = bt(5906);

    function qt() {}

    function Kt() {}
    Kt.resetWarningCache = qt, tt.exports = function() {
      function tt(tt, jt, bt, qt, Kt, Wt) {
        if (Wt !== dt) {
          var Dt = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Dt.name = "Invariant Violation", Dt
        }
      }

      function jt() {
        return tt
      }
      tt.isRequired = tt;
      var bt = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: jt,
        element: tt,
        elementType: tt,
        instanceOf: jt,
        node: tt,
        objectOf: jt,
        oneOf: jt,
        oneOfType: jt,
        shape: jt,
        exact: jt,
        checkPropTypes: Kt,
        resetWarningCache: qt
      };
      return bt.PropTypes = bt, bt
    }
  },
  5896: (tt, jt, bt) => {
    tt.exports = bt(5902)()
  },
  5906: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7721: (tt, jt, bt) => {
    function dt(tt, jt) {
      (null == jt || jt > tt.length) && (jt = tt.length);
      for (var bt = 0, dt = Array(jt); bt < jt; bt++) dt[bt] = tt[bt];
      return dt
    }

    function qt(tt, jt) {
      for (var bt = 0; bt < jt.length; bt++) {
        var dt = jt[bt];
        dt.enumerable = dt.enumerable || !1, dt.configurable = !0, "value" in dt && (dt.writable = !0), Object.defineProperty(tt, Vt(dt.key), dt)
      }
    }

    function Kt(tt, jt) {
      var bt = "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
      if (!bt) {
        if (Array.isArray(tt) || (bt = It(tt)) || jt && tt && "number" == typeof tt.length) {
          bt && (tt = bt);
          var dt = 0,
            qt = function() {};
          return {
            s: qt,
            n: function() {
              return dt >= tt.length ? {
                done: !0
              } : {
                done: !1,
                value: tt[dt++]
              }
            },
            e: function(tt) {
              throw tt
            },
            f: qt
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Kt, Wt = !0,
        Dt = !1;
      return {
        s: function() {
          bt = bt.call(tt)
        },
        n: function() {
          var tt = bt.next();
          return Wt = tt.done, tt
        },
        e: function(tt) {
          Dt = !0, Kt = tt
        },
        f: function() {
          try {
            Wt || null == bt.return || bt.return()
          } finally {
            if (Dt) throw Kt
          }
        }
      }
    }

    function Wt(tt, jt, bt) {
      return (jt = Vt(jt)) in tt ? Object.defineProperty(tt, jt, {
        value: bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[jt] = bt, tt
    }

    function Dt(tt, jt) {
      var bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var dt = Object.getOwnPropertySymbols(tt);
        jt && (dt = dt.filter((function(jt) {
          return Object.getOwnPropertyDescriptor(tt, jt).enumerable
        }))), bt.push.apply(bt, dt)
      }
      return bt
    }

    function Qt(tt) {
      for (var jt = 1; jt < arguments.length; jt++) {
        var bt = null != arguments[jt] ? arguments[jt] : {};
        jt % 2 ? Dt(Object(bt), !0).forEach((function(jt) {
          Wt(tt, jt, bt[jt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(bt)) : Dt(Object(bt)).forEach((function(jt) {
          Object.defineProperty(tt, jt, Object.getOwnPropertyDescriptor(bt, jt))
        }))
      }
      return tt
    }

    function Ct(tt, jt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, jt) {
        var bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != bt) {
          var dt, qt, Kt, Wt, Dt = [],
            Qt = !0,
            Ct = !1;
          try {
            if (Kt = (bt = bt.call(tt)).next, 0 === jt) {
              if (Object(bt) !== bt) return;
              Qt = !1
            } else
              for (; !(Qt = (dt = Kt.call(bt)).done) && (Dt.push(dt.value), Dt.length !== jt); Qt = !0);
          } catch (tt) {
            Ct = !0, qt = tt
          } finally {
            try {
              if (!Qt && null != bt.return && (Wt = bt.return(), Object(Wt) !== Wt)) return
            } finally {
              if (Ct) throw qt
            }
          }
          return Dt
        }
      }(tt, jt) || It(tt, jt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Jt(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return dt(tt)
      }(tt) || function(tt) {
        if ("undefined" != typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || It(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Vt(tt) {
      var jt = function(tt, jt) {
        if ("object" != typeof tt || !tt) return tt;
        var bt = tt[Symbol.toPrimitive];
        if (void 0 !== bt) {
          var dt = bt.call(tt, jt || "default");
          if ("object" != typeof dt) return dt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == typeof jt ? jt : jt + ""
    }

    function pt(tt) {
      return pt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, pt(tt)
    }

    function It(tt, jt) {
      if (tt) {
        if ("string" == typeof tt) return dt(tt, jt);
        var bt = {}.toString.call(tt).slice(8, -1);
        return "Object" === bt && tt.constructor && (bt = tt.constructor.name), "Map" === bt || "Set" === bt ? Array.from(tt) : "Arguments" === bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bt) ? dt(tt, jt) : void 0
      }
    }
    bt.r(jt), bt.d(jt, {
      api: () => fb,
      config: () => Kq,
      counter: () => Iq,
      dom: () => Dq,
      findIconDefinition: () => Qq,
      icon: () => Jq,
      layer: () => Vq,
      library: () => Wq,
      noAuto: () => qq,
      parse: () => aq,
      text: () => pq,
      toHtml: () => Cq
    });
    var Tt = function() {},
      nt = {},
      ot = {},
      rt = null,
      it = {
        mark: Tt,
        measure: Tt
      };
    try {
      "undefined" !== typeof window && (nt = window), "undefined" !== typeof document && (ot = document), "undefined" !== typeof MutationObserver && (rt = MutationObserver), "undefined" !== typeof performance && (it = performance)
    } catch (Xt) {}
    var Rt, zt, lt = (nt.navigator || {}).userAgent,
      Bt = void 0 === lt ? "" : lt,
      Yt = nt,
      Nt = ot,
      vt = rt,
      Ot = it,
      St = (Yt.document, !!Nt.documentElement && !!Nt.head && "function" === typeof Nt.addEventListener && "function" === typeof Nt.createElement),
      Mt = ~Bt.indexOf("MSIE") || ~Bt.indexOf("Trident/"),
      Ht = {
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
      ct = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      st = "classic",
      mt = "duotone",
      et = "sharp",
      Ut = "sharp-duotone",
      Gt = "chisel",
      xt = "etch",
      ht = "graphite",
      Zt = "jelly",
      Pt = "jelly-duo",
      ut = "jelly-fill",
      gt = "notdog",
      Xt = "notdog-duo",
      Et = "slab",
      Ft = "slab-press",
      yt = "thumbprint",
      Lt = "utility",
      kt = "utility-duo",
      ft = "utility-fill",
      wt = "whiteboard",
      At = [st, mt, et, Ut, Gt, xt, ht, Zt, Pt, ut, gt, Xt, Et, Ft, yt, Lt, kt, ft, wt],
      tj = (Wt(Wt(Wt(Wt(Wt(Wt(Wt(Wt(Wt(Wt(Rt = {}, st, "Classic"), mt, "Duotone"), et, "Sharp"), Ut, "Sharp Duotone"), Gt, "Chisel"), xt, "Etch"), ht, "Graphite"), Zt, "Jelly"), Pt, "Jelly Duo"), ut, "Jelly Fill"), Wt(Wt(Wt(Wt(Wt(Wt(Wt(Wt(Wt(Rt, gt, "Notdog"), Xt, "Notdog Duo"), Et, "Slab"), Ft, "Slab Press"), yt, "Thumbprint"), Lt, "Utility"), kt, "Utility Duo"), ft, "Utility Fill"), wt, "Whiteboard"), new Map([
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
      jj = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      bj = {
        fak: "kit",
        "fa-kit": "kit"
      },
      dj = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      qj = (Wt(Wt({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      Kj = {
        "kit-duotone": "fakd"
      },
      Wj = "duotone-group",
      Dj = "swap-opacity",
      aj = "primary",
      Qj = "secondary",
      Cj = (Wt(Wt(Wt(Wt(Wt(Wt(Wt(Wt(Wt(Wt(zt = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Wt(Wt(Wt(Wt(Wt(Wt(Wt(Wt(Wt(zt, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Wt(Wt({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Jj = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      Vj = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      pj = Vj.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Ij = [].concat(Jt(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Wj, Dj, aj, Qj]).concat(Vj.map((function(tt) {
        return "".concat(tt, "x")
      }))).concat(pj.map((function(tt) {
        return "w-".concat(tt)
      }))),
      Tj = "___FONT_AWESOME___",
      nj = "svg-inline--fa",
      oj = "data-fa-i2svg",
      rj = "data-fa-pseudo-element",
      ij = "data-prefix",
      Rj = "data-icon",
      zj = "fontawesome-i2svg",
      lj = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Bj = ["::before", "::after", ":before", ":after"],
      Yj = function() {
        try {
          return !0
        } catch (tt) {
          return !1
        }
      }();

    function Nj(tt) {
      return new Proxy(tt, {
        get: function(tt, jt) {
          return jt in tt ? tt[jt] : tt[st]
        }
      })
    }
    var vj = Qt({}, Ht);
    vj[st] = Qt(Qt(Qt(Qt({}, {
      "fa-duotone": "duotone"
    }), Ht[st]), bj), dj);
    var Oj = Nj(vj),
      Sj = Qt({}, {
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
    Sj[st] = Qt(Qt(Qt(Qt({}, {
      duotone: "fad"
    }), Sj[st]), qj), Kj);
    var Mj = Nj(Sj),
      Hj = Qt({}, Cj);
    Hj[st] = Qt(Qt({}, Hj[st]), {
      fak: "fa-kit"
    });
    var cj = Nj(Hj),
      sj = Qt({}, {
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
    sj[st] = Qt(Qt({}, sj[st]), {
      "fa-kit": "fak"
    });
    Nj(sj);
    var mj = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      ej = "fa-layers-text",
      Uj = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      Gj = (Nj(Qt({}, {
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
      xj = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      hj = [].concat(Jt(["kit"]), Jt(Ij)),
      Zj = Yt.FontAwesomeConfig || {};
    if (Nt && "function" === typeof Nt.querySelector) {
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
        var jt = Ct(tt, 2),
          bt = jt[0],
          dt = jt[1],
          qt = function(tt) {
            return "" === tt || "false" !== tt && ("true" === tt || tt)
          }(function(tt) {
            var jt = Nt.querySelector("script[" + tt + "]");
            if (jt) return jt.getAttribute(tt)
          }(bt));
        void 0 !== qt && null !== qt && (Zj[dt] = qt)
      }))
    }
    var Pj = {
      styleDefault: "solid",
      familyDefault: st,
      cssPrefix: "fa",
      replacementClass: nj,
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
    Zj.familyPrefix && (Zj.cssPrefix = Zj.familyPrefix);
    var uj = Qt(Qt({}, Pj), Zj);
    uj.autoReplaceSvg || (uj.observeMutations = !1);
    var gj = {};
    Object.keys(Pj).forEach((function(tt) {
      Object.defineProperty(gj, tt, {
        enumerable: !0,
        set: function(jt) {
          uj[tt] = jt, Xj.forEach((function(tt) {
            return tt(gj)
          }))
        },
        get: function() {
          return uj[tt]
        }
      })
    })), Object.defineProperty(gj, "familyPrefix", {
      enumerable: !0,
      set: function(tt) {
        uj.cssPrefix = tt, Xj.forEach((function(tt) {
          return tt(gj)
        }))
      },
      get: function() {
        return uj.cssPrefix
      }
    }), Yt.FontAwesomeConfig = gj;
    var Xj = [];
    var Ej = 16,
      Fj = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function yj() {
      for (var tt = 12, jt = ""; tt-- > 0;) jt += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return jt
    }

    function Lj(tt) {
      for (var jt = [], bt = (tt || []).length >>> 0; bt--;) jt[bt] = tt[bt];
      return jt
    }

    function kj(tt) {
      return tt.classList ? Lj(tt.classList) : (tt.getAttribute("class") || "").split(" ").filter((function(tt) {
        return tt
      }))
    }

    function fj(tt) {
      return "".concat(tt).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function wj(tt) {
      return Object.keys(tt || {}).reduce((function(jt, bt) {
        return jt + "".concat(bt, ": ").concat(tt[bt].trim(), ";")
      }), "")
    }

    function Aj(tt) {
      return tt.size !== Fj.size || tt.x !== Fj.x || tt.y !== Fj.y || tt.rotate !== Fj.rotate || tt.flipX || tt.flipY
    }

    function tb() {
      var tt = "fa",
        jt = nj,
        bt = gj.cssPrefix,
        dt = gj.replacementClass,
        qt = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (bt !== tt || dt !== jt) {
        var Kt = new RegExp("\\.".concat(tt, "\\-"), "g"),
          Wt = new RegExp("\\--".concat(tt, "\\-"), "g"),
          Dt = new RegExp("\\.".concat(jt), "g");
        qt = qt.replace(Kt, ".".concat(bt, "-")).replace(Wt, "--".concat(bt, "-")).replace(Dt, ".".concat(dt))
      }
      return qt
    }
    var jb = !1;

    function bb() {
      gj.autoAddCss && !jb && (! function(tt) {
        if (tt && St) {
          var jt = Nt.createElement("style");
          jt.setAttribute("type", "text/css"), jt.innerHTML = tt;
          for (var bt = Nt.head.childNodes, dt = null, qt = bt.length - 1; qt > -1; qt--) {
            var Kt = bt[qt],
              Wt = (Kt.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Wt) > -1 && (dt = Kt)
          }
          Nt.head.insertBefore(jt, dt)
        }
      }(tb()), jb = !0)
    }
    var db = {
        mixout: function() {
          return {
            dom: {
              css: tb,
              insertCss: bb
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              bb()
            },
            beforeI2svg: function() {
              bb()
            }
          }
        }
      },
      qb = Yt || {};
    qb[Tj] || (qb[Tj] = {}), qb[Tj].styles || (qb[Tj].styles = {}), qb[Tj].hooks || (qb[Tj].hooks = {}), qb[Tj].shims || (qb[Tj].shims = []);
    var Kb = qb[Tj],
      Wb = [],
      Db = function() {
        Nt.removeEventListener("DOMContentLoaded", Db), ab = 1, Wb.map((function(tt) {
          return tt()
        }))
      },
      ab = !1;

    function Qb(tt) {
      var jt = tt.tag,
        bt = tt.attributes,
        dt = void 0 === bt ? {} : bt,
        qt = tt.children,
        Kt = void 0 === qt ? [] : qt;
      return "string" === typeof tt ? fj(tt) : "<".concat(jt, " ").concat(function(tt) {
        return Object.keys(tt || {}).reduce((function(jt, bt) {
          return jt + "".concat(bt, '="').concat(fj(tt[bt]), '" ')
        }), "").trim()
      }(dt), ">").concat(Kt.map(Qb).join(""), "</").concat(jt, ">")
    }

    function Cb(tt, jt, bt) {
      if (tt && tt[jt] && tt[jt][bt]) return {
        prefix: jt,
        iconName: bt,
        icon: tt[jt][bt]
      }
    }
    St && ((ab = (Nt.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Nt.readyState)) || Nt.addEventListener("DOMContentLoaded", Db));
    var Jb = function(tt, jt, bt, dt) {
      var qt, Kt, Wt, Dt = Object.keys(tt),
        Qt = Dt.length,
        Ct = void 0 !== dt ? function(tt, jt) {
          return function(bt, dt, qt, Kt) {
            return tt.call(jt, bt, dt, qt, Kt)
          }
        }(jt, dt) : jt;
      for (void 0 === bt ? (qt = 1, Wt = tt[Dt[0]]) : (qt = 0, Wt = bt); qt < Qt; qt++) Wt = Ct(Wt, tt[Kt = Dt[qt]], Kt, tt);
      return Wt
    };

    function Vb(tt) {
      return 1 !== Jt(tt).length ? null : tt.codePointAt(0).toString(16)
    }

    function pb(tt) {
      return Object.keys(tt).reduce((function(jt, bt) {
        var dt = tt[bt];
        return !!dt.icon ? jt[dt.iconName] = dt.icon : jt[bt] = dt, jt
      }), {})
    }

    function Ib(tt, jt) {
      var bt = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        dt = void 0 !== bt && bt,
        qt = pb(jt);
      "function" !== typeof Kb.hooks.addPack || dt ? Kb.styles[tt] = Qt(Qt({}, Kb.styles[tt] || {}), qt) : Kb.hooks.addPack(tt, pb(jt)), "fas" === tt && Ib("fa", jt)
    }
    var Tb = Kb.styles,
      nb = Kb.shims,
      ob = Object.keys(cj),
      rb = ob.reduce((function(tt, jt) {
        return tt[jt] = Object.keys(cj[jt]), tt
      }), {}),
      ib = null,
      Rb = {},
      zb = {},
      lb = {},
      Bb = {},
      Yb = {};

    function Nb(tt, jt) {
      var bt, dt = jt.split("-"),
        qt = dt[0],
        Kt = dt.slice(1).join("-");
      return qt !== tt || "" === Kt || (bt = Kt, ~hj.indexOf(bt)) ? null : Kt
    }
    var vb, Ob = function() {
      var tt = function(tt) {
        return Jb(Tb, (function(jt, bt, dt) {
          return jt[dt] = Jb(bt, tt, {}), jt
        }), {})
      };
      Rb = tt((function(tt, jt, bt) {
        (jt[3] && (tt[jt[3]] = bt), jt[2]) && jt[2].filter((function(tt) {
          return "number" === typeof tt
        })).forEach((function(jt) {
          tt[jt.toString(16)] = bt
        }));
        return tt
      })), zb = tt((function(tt, jt, bt) {
        (tt[bt] = bt, jt[2]) && jt[2].filter((function(tt) {
          return "string" === typeof tt
        })).forEach((function(jt) {
          tt[jt] = bt
        }));
        return tt
      })), Yb = tt((function(tt, jt, bt) {
        var dt = jt[2];
        return tt[bt] = bt, dt.forEach((function(jt) {
          tt[jt] = bt
        })), tt
      }));
      var jt = "far" in Tb || gj.autoFetchSvg,
        bt = Jb(nb, (function(tt, bt) {
          var dt = bt[0],
            qt = bt[1],
            Kt = bt[2];
          return "far" !== qt || jt || (qt = "fas"), "string" === typeof dt && (tt.names[dt] = {
            prefix: qt,
            iconName: Kt
          }), "number" === typeof dt && (tt.unicodes[dt.toString(16)] = {
            prefix: qt,
            iconName: Kt
          }), tt
        }), {
          names: {},
          unicodes: {}
        });
      lb = bt.names, Bb = bt.unicodes, ib = sb(gj.styleDefault, {
        family: gj.familyDefault
      })
    };

    function Sb(tt, jt) {
      return (Rb[tt] || {})[jt]
    }

    function Mb(tt, jt) {
      return (Yb[tt] || {})[jt]
    }

    function Hb(tt) {
      return lb[tt] || {
        prefix: null,
        iconName: null
      }
    }

    function cb() {
      return ib
    }
    vb = function(tt) {
      ib = sb(tt.styleDefault, {
        family: gj.familyDefault
      })
    }, Xj.push(vb), Ob();

    function sb(tt) {
      var jt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        bt = void 0 === jt ? st : jt,
        dt = Oj[bt][tt];
      if (bt === mt && !tt) return "fad";
      var qt = Mj[bt][tt] || Mj[bt][dt],
        Kt = tt in Kb.styles ? tt : null;
      return qt || Kt || null
    }

    function mb(tt) {
      return tt.sort().filter((function(tt, jt, bt) {
        return bt.indexOf(tt) === jt
      }))
    }
    var eb = Jj.concat(jj);

    function Ub(tt) {
      var jt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        bt = void 0 !== jt && jt,
        dt = null,
        qt = mb(tt.filter((function(tt) {
          return eb.includes(tt)
        }))),
        Kt = mb(tt.filter((function(tt) {
          return !eb.includes(tt)
        }))),
        Wt = Ct(qt.filter((function(tt) {
          return dt = tt, !ct.includes(tt)
        })), 1)[0],
        Dt = void 0 === Wt ? null : Wt,
        Jt = function(tt) {
          var jt = st,
            bt = ob.reduce((function(tt, jt) {
              return tt[jt] = "".concat(gj.cssPrefix, "-").concat(jt), tt
            }), {});
          return At.forEach((function(dt) {
            (tt.includes(bt[dt]) || tt.some((function(tt) {
              return rb[dt].includes(tt)
            }))) && (jt = dt)
          })), jt
        }(qt),
        Vt = Qt(Qt({}, function(tt) {
          var jt = [],
            bt = null;
          return tt.forEach((function(tt) {
            var dt = Nb(gj.cssPrefix, tt);
            dt ? bt = dt : tt && jt.push(tt)
          })), {
            iconName: bt,
            rest: jt
          }
        }(Kt)), {}, {
          prefix: sb(Dt, {
            family: Jt
          })
        });
      return Qt(Qt(Qt({}, Vt), function(tt) {
        var jt = tt.values,
          bt = tt.family,
          dt = tt.canonical,
          qt = tt.givenPrefix,
          Kt = void 0 === qt ? "" : qt,
          Wt = tt.styles,
          Dt = void 0 === Wt ? {} : Wt,
          Qt = tt.config,
          Ct = void 0 === Qt ? {} : Qt,
          Jt = bt === mt,
          Vt = jt.includes("fa-duotone") || jt.includes("fad"),
          pt = "duotone" === Ct.familyDefault,
          It = "fad" === dt.prefix || "fa-duotone" === dt.prefix;
        !Jt && (Vt || pt || It) && (dt.prefix = "fad");
        (jt.includes("fa-brands") || jt.includes("fab")) && (dt.prefix = "fab");
        if (!dt.prefix && Gb.includes(bt)) {
          if (Object.keys(Dt).find((function(tt) {
              return xb.includes(tt)
            })) || Ct.autoFetchSvg) {
            var Tt = tj.get(bt).defaultShortPrefixId;
            dt.prefix = Tt, dt.iconName = Mb(dt.prefix, dt.iconName) || dt.iconName
          }
        }
        "fa" !== dt.prefix && "fa" !== Kt || (dt.prefix = cb() || "fas");
        return dt
      }({
        values: tt,
        family: Jt,
        styles: Tb,
        config: gj,
        canonical: Vt,
        givenPrefix: dt
      })), function(tt, jt, bt) {
        var dt = bt.prefix,
          qt = bt.iconName;
        if (tt || !dt || !qt) return {
          prefix: dt,
          iconName: qt
        };
        var Kt = "fa" === jt ? Hb(qt) : {},
          Wt = Mb(dt, qt);
        qt = Kt.iconName || Wt || qt, "far" !== (dt = Kt.prefix || dt) || Tb.far || !Tb.fas || gj.autoFetchSvg || (dt = "fas");
        return {
          prefix: dt,
          iconName: qt
        }
      }(bt, dt, Vt))
    }
    var Gb = At.filter((function(tt) {
        return tt !== st || tt !== mt
      })),
      xb = Object.keys(Cj).filter((function(tt) {
        return tt !== st
      })).map((function(tt) {
        return Object.keys(Cj[tt])
      })).flat();
    var hb = function() {
        return function(tt, jt, bt) {
          return jt && qt(tt.prototype, jt), bt && qt(tt, bt), Object.defineProperty(tt, "prototype", {
            writable: !1
          }), tt
        }((function tt() {
          ! function(tt, jt) {
            if (!(tt instanceof jt)) throw new TypeError("Cannot call a class as a function")
          }(this, tt), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var tt = this, jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
            var qt = bt.reduce(this._pullDefinitions, {});
            Object.keys(qt).forEach((function(jt) {
              tt.definitions[jt] = Qt(Qt({}, tt.definitions[jt] || {}), qt[jt]), Ib(jt, qt[jt]);
              var bt = cj[st][jt];
              bt && Ib(bt, qt[jt]), Ob()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(tt, jt) {
            var bt = jt.prefix && jt.iconName && jt.icon ? {
              0: jt
            } : jt;
            return Object.keys(bt).map((function(jt) {
              var dt = bt[jt],
                qt = dt.prefix,
                Kt = dt.iconName,
                Wt = dt.icon,
                Dt = Wt[2];
              tt[qt] || (tt[qt] = {}), Dt.length > 0 && Dt.forEach((function(jt) {
                "string" === typeof jt && (tt[qt][jt] = Wt)
              })), tt[qt][Kt] = Wt
            })), tt
          }
        }])
      }(),
      Zb = [],
      Pb = {},
      ub = {},
      gb = Object.keys(ub);

    function Xb(tt, jt) {
      for (var bt = arguments.length, dt = new Array(bt > 2 ? bt - 2 : 0), qt = 2; qt < bt; qt++) dt[qt - 2] = arguments[qt];
      return (Pb[tt] || []).forEach((function(tt) {
        jt = tt.apply(null, [jt].concat(dt))
      })), jt
    }

    function Eb(tt) {
      for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
      (Pb[tt] || []).forEach((function(tt) {
        tt.apply(null, bt)
      }))
    }

    function Fb() {
      var tt = arguments[0],
        jt = Array.prototype.slice.call(arguments, 1);
      return ub[tt] ? ub[tt].apply(null, jt) : void 0
    }

    function yb(tt) {
      "fa" === tt.prefix && (tt.prefix = "fas");
      var jt = tt.iconName,
        bt = tt.prefix || cb();
      if (jt) return jt = Mb(bt, jt) || jt, Cb(Lb.definitions, bt, jt) || Cb(Kb.styles, bt, jt)
    }
    var Lb = new hb,
      kb = {
        i2svg: function() {
          var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return St ? (Eb("beforeI2svg", tt), Fb("pseudoElements2svg", tt), Fb("i2svg", tt)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var tt, jt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            bt = jt.autoReplaceSvgRoot;
          !1 === gj.autoReplaceSvg && (gj.autoReplaceSvg = !0), gj.observeMutations = !0, tt = function() {
            wb({
              autoReplaceSvgRoot: bt
            }), Eb("watch", jt)
          }, St && (ab ? setTimeout(tt, 0) : Wb.push(tt))
        }
      },
      fb = {
        noAuto: function() {
          gj.autoReplaceSvg = !1, gj.observeMutations = !1, Eb("noAuto")
        },
        config: gj,
        dom: kb,
        parse: {
          icon: function(tt) {
            if (null === tt) return null;
            if ("object" === pt(tt) && tt.prefix && tt.iconName) return {
              prefix: tt.prefix,
              iconName: Mb(tt.prefix, tt.iconName) || tt.iconName
            };
            if (Array.isArray(tt) && 2 === tt.length) {
              var jt = 0 === tt[1].indexOf("fa-") ? tt[1].slice(3) : tt[1],
                bt = sb(tt[0]);
              return {
                prefix: bt,
                iconName: Mb(bt, jt) || jt
              }
            }
            if ("string" === typeof tt && (tt.indexOf("".concat(gj.cssPrefix, "-")) > -1 || tt.match(mj))) {
              var dt = Ub(tt.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: dt.prefix || cb(),
                iconName: Mb(dt.prefix, dt.iconName) || dt.iconName
              }
            }
            if ("string" === typeof tt) {
              var qt = cb();
              return {
                prefix: qt,
                iconName: Mb(qt, tt) || tt
              }
            }
          }
        },
        library: Lb,
        findIconDefinition: yb,
        toHtml: Qb
      },
      wb = function() {
        var tt = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          jt = void 0 === tt ? Nt : tt;
        (Object.keys(Kb.styles).length > 0 || gj.autoFetchSvg) && St && gj.autoReplaceSvg && fb.dom.i2svg({
          node: jt
        })
      };

    function Ab(tt, jt) {
      return Object.defineProperty(tt, "abstract", {
        get: jt
      }), Object.defineProperty(tt, "html", {
        get: function() {
          return tt.abstract.map((function(tt) {
            return Qb(tt)
          }))
        }
      }), Object.defineProperty(tt, "node", {
        get: function() {
          if (St) {
            var jt = Nt.createElement("div");
            return jt.innerHTML = tt.html, jt.children
          }
        }
      }), tt
    }

    function td(tt) {
      var jt = tt.icons,
        bt = jt.main,
        dt = jt.mask,
        qt = tt.prefix,
        Kt = tt.iconName,
        Wt = tt.transform,
        Dt = tt.symbol,
        Ct = tt.maskId,
        Jt = tt.extra,
        Vt = tt.watchable,
        pt = void 0 !== Vt && Vt,
        It = dt.found ? dt : bt,
        Tt = It.width,
        nt = It.height,
        ot = [gj.replacementClass, Kt ? "".concat(gj.cssPrefix, "-").concat(Kt) : ""].filter((function(tt) {
          return -1 === Jt.classes.indexOf(tt)
        })).filter((function(tt) {
          return "" !== tt || !!tt
        })).concat(Jt.classes).join(" "),
        rt = {
          children: [],
          attributes: Qt(Qt({}, Jt.attributes), {}, {
            "data-prefix": qt,
            "data-icon": Kt,
            class: ot,
            role: Jt.attributes.role || "img",
            viewBox: "0 0 ".concat(Tt, " ").concat(nt)
          })
        };
      (function(tt) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(jt) {
          return jt in tt
        }))
      })(Jt.attributes) || Jt.attributes["aria-hidden"] || (rt.attributes["aria-hidden"] = "true"), pt && (rt.attributes[oj] = "");
      var it = Qt(Qt({}, rt), {}, {
          prefix: qt,
          iconName: Kt,
          main: bt,
          mask: dt,
          maskId: Ct,
          transform: Wt,
          symbol: Dt,
          styles: Qt({}, Jt.styles)
        }),
        Rt = dt.found && bt.found ? Fb("generateAbstractMask", it) || {
          children: [],
          attributes: {}
        } : Fb("generateAbstractIcon", it) || {
          children: [],
          attributes: {}
        },
        zt = Rt.children,
        lt = Rt.attributes;
      return it.children = zt, it.attributes = lt, Dt ? function(tt) {
        var jt = tt.prefix,
          bt = tt.iconName,
          dt = tt.children,
          qt = tt.attributes,
          Kt = tt.symbol,
          Wt = !0 === Kt ? "".concat(jt, "-").concat(gj.cssPrefix, "-").concat(bt) : Kt;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Qt(Qt({}, qt), {}, {
              id: Wt
            }),
            children: dt
          }]
        }]
      }(it) : function(tt) {
        var jt = tt.children,
          bt = tt.main,
          dt = tt.mask,
          qt = tt.attributes,
          Kt = tt.styles,
          Wt = tt.transform;
        if (Aj(Wt) && bt.found && !dt.found) {
          var Dt = {
            x: bt.width / bt.height / 2,
            y: .5
          };
          qt.style = wj(Qt(Qt({}, Kt), {}, {
            "transform-origin": "".concat(Dt.x + Wt.x / 16, "em ").concat(Dt.y + Wt.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: qt,
          children: jt
        }]
      }(it)
    }

    function jd(tt) {
      var jt = tt.content,
        bt = tt.width,
        dt = tt.height,
        qt = tt.transform,
        Kt = tt.extra,
        Wt = tt.watchable,
        Dt = void 0 !== Wt && Wt,
        Ct = Qt(Qt({}, Kt.attributes), {}, {
          class: Kt.classes.join(" ")
        });
      Dt && (Ct[oj] = "");
      var Jt = Qt({}, Kt.styles);
      Aj(qt) && (Jt.transform = function(tt) {
        var jt = tt.transform,
          bt = tt.width,
          dt = void 0 === bt ? 16 : bt,
          qt = tt.height,
          Kt = void 0 === qt ? 16 : qt,
          Wt = tt.startCentered,
          Dt = void 0 !== Wt && Wt,
          Qt = "";
        return Qt += Dt && Mt ? "translate(".concat(jt.x / Ej - dt / 2, "em, ").concat(jt.y / Ej - Kt / 2, "em) ") : Dt ? "translate(calc(-50% + ".concat(jt.x / Ej, "em), calc(-50% + ").concat(jt.y / Ej, "em)) ") : "translate(".concat(jt.x / Ej, "em, ").concat(jt.y / Ej, "em) "), Qt += "scale(".concat(jt.size / Ej * (jt.flipX ? -1 : 1), ", ").concat(jt.size / Ej * (jt.flipY ? -1 : 1), ") "), Qt + "rotate(".concat(jt.rotate, "deg) ")
      }({
        transform: qt,
        startCentered: !0,
        width: bt,
        height: dt
      }), Jt["-webkit-transform"] = Jt.transform);
      var Vt = wj(Jt);
      Vt.length > 0 && (Ct.style = Vt);
      var pt = [];
      return pt.push({
        tag: "span",
        attributes: Ct,
        children: [jt]
      }), pt
    }
    var bd = Kb.styles;

    function dd(tt) {
      var jt = tt[0],
        bt = tt[1],
        dt = Ct(tt.slice(4), 1)[0];
      return {
        found: !0,
        width: jt,
        height: bt,
        icon: Array.isArray(dt) ? {
          tag: "g",
          attributes: {
            class: "".concat(gj.cssPrefix, "-").concat(xj.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(gj.cssPrefix, "-").concat(xj.SECONDARY),
              fill: "currentColor",
              d: dt[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(gj.cssPrefix, "-").concat(xj.PRIMARY),
              fill: "currentColor",
              d: dt[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: dt
          }
        }
      }
    }
    var qd = {
      found: !1,
      width: 512,
      height: 512
    };

    function Kd(tt, jt) {
      var bt = jt;
      return "fa" === jt && null !== gj.styleDefault && (jt = cb()), new Promise((function(dt, qt) {
        if ("fa" === bt) {
          var Kt = Hb(tt) || {};
          tt = Kt.iconName || tt, jt = Kt.prefix || jt
        }
        if (tt && jt && bd[jt] && bd[jt][tt]) return dt(dd(bd[jt][tt]));
        ! function(tt, jt) {
          Yj || gj.showMissingIcons || !tt || console.error('Icon with name "'.concat(tt, '" and prefix "').concat(jt, '" is missing.'))
        }(tt, jt), dt(Qt(Qt({}, qd), {}, {
          icon: gj.showMissingIcons && tt && Fb("missingIconAbstract") || {}
        }))
      }))
    }
    var Wd = function() {},
      Dd = gj.measurePerformance && Ot && Ot.mark && Ot.measure ? Ot : {
        mark: Wd,
        measure: Wd
      },
      Qd = 'FA "7.2.0"',
      Cd = function(tt) {
        Dd.mark("".concat(Qd, " ").concat(tt, " ends")), Dd.measure("".concat(Qd, " ").concat(tt), "".concat(Qd, " ").concat(tt, " begins"), "".concat(Qd, " ").concat(tt, " ends"))
      },
      Jd = function(tt) {
        return Dd.mark("".concat(Qd, " ").concat(tt, " begins")),
          function() {
            return Cd(tt)
          }
      },
      Vd = function() {};

    function pd(tt) {
      return "string" === typeof(tt.getAttribute ? tt.getAttribute(oj) : null)
    }

    function Id(tt) {
      return Nt.createElementNS("http://www.w3.org/2000/svg", tt)
    }

    function Td(tt) {
      return Nt.createElement(tt)
    }

    function nd(tt) {
      var jt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        bt = void 0 === jt ? "svg" === tt.tag ? Id : Td : jt;
      if ("string" === typeof tt) return Nt.createTextNode(tt);
      var dt = bt(tt.tag);
      return Object.keys(tt.attributes || []).forEach((function(jt) {
        dt.setAttribute(jt, tt.attributes[jt])
      })), (tt.children || []).forEach((function(tt) {
        dt.appendChild(nd(tt, {
          ceFn: bt
        }))
      })), dt
    }
    var od = {
      replace: function(tt) {
        var jt = tt[0];
        if (jt.parentNode)
          if (tt[1].forEach((function(tt) {
              jt.parentNode.insertBefore(nd(tt), jt)
            })), null === jt.getAttribute(oj) && gj.keepOriginalSource) {
            var bt = Nt.createComment(function(tt) {
              var jt = " ".concat(tt.outerHTML, " ");
              return "".concat(jt, "Font Awesome fontawesome.com ")
            }(jt));
            jt.parentNode.replaceChild(bt, jt)
          } else jt.remove()
      },
      nest: function(tt) {
        var jt = tt[0],
          bt = tt[1];
        if (~kj(jt).indexOf(gj.replacementClass)) return od.replace(tt);
        var dt = new RegExp("".concat(gj.cssPrefix, "-.*"));
        if (delete bt[0].attributes.id, bt[0].attributes.class) {
          var qt = bt[0].attributes.class.split(" ").reduce((function(tt, jt) {
            return jt === gj.replacementClass || jt.match(dt) ? tt.toSvg.push(jt) : tt.toNode.push(jt), tt
          }), {
            toNode: [],
            toSvg: []
          });
          bt[0].attributes.class = qt.toSvg.join(" "), 0 === qt.toNode.length ? jt.removeAttribute("class") : jt.setAttribute("class", qt.toNode.join(" "))
        }
        var Kt = bt.map((function(tt) {
          return Qb(tt)
        })).join("\n");
        jt.setAttribute(oj, ""), jt.innerHTML = Kt
      }
    };

    function rd(tt) {
      tt()
    }

    function Rd(tt, jt) {
      var bt = "function" === typeof jt ? jt : Vd;
      if (0 === tt.length) bt();
      else {
        var dt = rd;
        "async" === gj.mutateApproach && (dt = Yt.requestAnimationFrame || rd), dt((function() {
          var jt = !0 === gj.autoReplaceSvg ? od.replace : od[gj.autoReplaceSvg] || od.replace,
            dt = Jd("mutate");
          tt.map(jt), dt(), bt()
        }))
      }
    }
    var zd = !1;

    function ld() {
      zd = !0
    }

    function Bd() {
      zd = !1
    }
    var Yd = null;

    function Nd(tt) {
      if (vt && gj.observeMutations) {
        var jt = tt.treeCallback,
          bt = void 0 === jt ? Vd : jt,
          dt = tt.nodeCallback,
          qt = void 0 === dt ? Vd : dt,
          Kt = tt.pseudoElementsCallback,
          Wt = void 0 === Kt ? Vd : Kt,
          Dt = tt.observeMutationsRoot,
          Qt = void 0 === Dt ? Nt : Dt;
        Yd = new vt((function(tt) {
          if (!zd) {
            var jt = cb();
            Lj(tt).forEach((function(tt) {
              if ("childList" === tt.type && tt.addedNodes.length > 0 && !pd(tt.addedNodes[0]) && (gj.searchPseudoElements && Wt(tt.target), bt(tt.target)), "attributes" === tt.type && tt.target.parentNode && gj.searchPseudoElements && Wt([tt.target], !0), "attributes" === tt.type && pd(tt.target) && ~Gj.indexOf(tt.attributeName))
                if ("class" === tt.attributeName && function(tt) {
                    var jt = tt.getAttribute ? tt.getAttribute(ij) : null,
                      bt = tt.getAttribute ? tt.getAttribute(Rj) : null;
                    return jt && bt
                  }(tt.target)) {
                  var dt = Ub(kj(tt.target)),
                    Kt = dt.prefix,
                    Dt = dt.iconName;
                  tt.target.setAttribute(ij, Kt || jt), Dt && tt.target.setAttribute(Rj, Dt)
                } else(Qt = tt.target) && Qt.classList && Qt.classList.contains && Qt.classList.contains(gj.replacementClass) && qt(tt.target);
              var Qt
            }))
          }
        })), St && Yd.observe(Qt, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function vd(tt) {
      var jt, bt, dt = tt.getAttribute("data-prefix"),
        qt = tt.getAttribute("data-icon"),
        Kt = void 0 !== tt.innerText ? tt.innerText.trim() : "",
        Wt = Ub(kj(tt));
      return Wt.prefix || (Wt.prefix = cb()), dt && qt && (Wt.prefix = dt, Wt.iconName = qt), Wt.iconName && Wt.prefix || (Wt.prefix && Kt.length > 0 && (Wt.iconName = (jt = Wt.prefix, bt = tt.innerText, (zb[jt] || {})[bt] || Sb(Wt.prefix, Vb(tt.innerText)))), !Wt.iconName && gj.autoFetchSvg && tt.firstChild && tt.firstChild.nodeType === Node.TEXT_NODE && (Wt.iconName = tt.firstChild.data)), Wt
    }

    function Od(tt) {
      var jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        bt = vd(tt),
        dt = bt.iconName,
        qt = bt.prefix,
        Kt = bt.rest,
        Wt = function(tt) {
          return Lj(tt.attributes).reduce((function(tt, jt) {
            return "class" !== tt.name && "style" !== tt.name && (tt[jt.name] = jt.value), tt
          }), {})
        }(tt),
        Dt = Xb("parseNodeAttributes", {}, tt),
        Ct = jt.styleParser ? function(tt) {
          var jt = tt.getAttribute("style"),
            bt = [];
          return jt && (bt = jt.split(";").reduce((function(tt, jt) {
            var bt = jt.split(":"),
              dt = bt[0],
              qt = bt.slice(1);
            return dt && qt.length > 0 && (tt[dt] = qt.join(":").trim()), tt
          }), {})), bt
        }(tt) : [];
      return Qt({
        iconName: dt,
        prefix: qt,
        transform: Fj,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Kt,
          styles: Ct,
          attributes: Wt
        }
      }, Dt)
    }
    var Sd = Kb.styles;

    function Md(tt) {
      var jt = "nest" === gj.autoReplaceSvg ? Od(tt, {
        styleParser: !1
      }) : Od(tt);
      return ~jt.extra.classes.indexOf(ej) ? Fb("generateLayersText", tt, jt) : Fb("generateSvgReplacementMutation", tt, jt)
    }

    function Hd(tt) {
      var jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!St) return Promise.resolve();
      var bt = Nt.documentElement.classList,
        dt = function(tt) {
          return bt.add("".concat(zj, "-").concat(tt))
        },
        qt = function(tt) {
          return bt.remove("".concat(zj, "-").concat(tt))
        },
        Kt = gj.autoFetchSvg ? [].concat(Jt(jj), Jt(Jj)) : ct.concat(Object.keys(Sd));
      Kt.includes("fa") || Kt.push("fa");
      var Wt = [".".concat(ej, ":not([").concat(oj, "])")].concat(Kt.map((function(tt) {
        return ".".concat(tt, ":not([").concat(oj, "])")
      }))).join(", ");
      if (0 === Wt.length) return Promise.resolve();
      var Dt = [];
      try {
        Dt = Lj(tt.querySelectorAll(Wt))
      } catch (Vt) {}
      if (!(Dt.length > 0)) return Promise.resolve();
      dt("pending"), qt("complete");
      var Qt = Jd("onTree"),
        Ct = Dt.reduce((function(tt, jt) {
          try {
            var bt = Md(jt);
            bt && tt.push(bt)
          } catch (Vt) {
            Yj || "MissingIcon" === Vt.name && console.error(Vt)
          }
          return tt
        }), []);
      return new Promise((function(tt, bt) {
        Promise.all(Ct).then((function(bt) {
          Rd(bt, (function() {
            dt("active"), dt("complete"), qt("pending"), "function" === typeof jt && jt(), Qt(), tt()
          }))
        })).catch((function(tt) {
          Qt(), bt(tt)
        }))
      }))
    }

    function cd(tt) {
      var jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Md(tt).then((function(tt) {
        tt && Rd([tt], jt)
      }))
    }
    var sd = function(tt) {
        var jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bt = jt.transform,
          dt = void 0 === bt ? Fj : bt,
          qt = jt.symbol,
          Kt = void 0 !== qt && qt,
          Wt = jt.mask,
          Dt = void 0 === Wt ? null : Wt,
          Ct = jt.maskId,
          Jt = void 0 === Ct ? null : Ct,
          Vt = jt.classes,
          pt = void 0 === Vt ? [] : Vt,
          It = jt.attributes,
          Tt = void 0 === It ? {} : It,
          nt = jt.styles,
          ot = void 0 === nt ? {} : nt;
        if (tt) {
          var rt = tt.prefix,
            it = tt.iconName,
            Rt = tt.icon;
          return Ab(Qt({
            type: "icon"
          }, tt), (function() {
            return Eb("beforeDOMElementCreation", {
              iconDefinition: tt,
              params: jt
            }), td({
              icons: {
                main: dd(Rt),
                mask: Dt ? dd(Dt.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: rt,
              iconName: it,
              transform: Qt(Qt({}, Fj), dt),
              symbol: Kt,
              maskId: Jt,
              extra: {
                attributes: Tt,
                styles: ot,
                classes: pt
              }
            })
          }))
        }
      },
      md = {
        mixout: function() {
          return {
            icon: (tt = sd, function(jt) {
              var bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                dt = (jt || {}).icon ? jt : yb(jt || {}),
                qt = bt.mask;
              return qt && (qt = (qt || {}).icon ? qt : yb(qt || {})), tt(dt, Qt(Qt({}, bt), {}, {
                mask: qt
              }))
            })
          };
          var tt
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(tt) {
              return tt.treeCallback = Hd, tt.nodeCallback = cd, tt
            }
          }
        },
        provides: function(tt) {
          tt.i2svg = function(tt) {
            var jt = tt.node,
              bt = void 0 === jt ? Nt : jt,
              dt = tt.callback;
            return Hd(bt, void 0 === dt ? function() {} : dt)
          }, tt.generateSvgReplacementMutation = function(tt, jt) {
            var bt = jt.iconName,
              dt = jt.prefix,
              qt = jt.transform,
              Kt = jt.symbol,
              Wt = jt.mask,
              Dt = jt.maskId,
              Qt = jt.extra;
            return new Promise((function(jt, Jt) {
              Promise.all([Kd(bt, dt), Wt.iconName ? Kd(Wt.iconName, Wt.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Wt) {
                var Jt = Ct(Wt, 2),
                  Vt = Jt[0],
                  pt = Jt[1];
                jt([tt, td({
                  icons: {
                    main: Vt,
                    mask: pt
                  },
                  prefix: dt,
                  iconName: bt,
                  transform: qt,
                  symbol: Kt,
                  maskId: Dt,
                  extra: Qt,
                  watchable: !0
                })])
              })).catch(Jt)
            }))
          }, tt.generateAbstractIcon = function(tt) {
            var jt, bt = tt.children,
              dt = tt.attributes,
              qt = tt.main,
              Kt = tt.transform,
              Wt = wj(tt.styles);
            return Wt.length > 0 && (dt.style = Wt), Aj(Kt) && (jt = Fb("generateAbstractTransformGrouping", {
              main: qt,
              transform: Kt,
              containerWidth: qt.width,
              iconWidth: qt.width
            })), bt.push(jt || qt.icon), {
              children: bt,
              attributes: dt
            }
          }
        }
      },
      ed = {
        mixout: function() {
          return {
            layer: function(tt) {
              var jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                bt = jt.classes,
                dt = void 0 === bt ? [] : bt;
              return Ab({
                type: "layer"
              }, (function() {
                Eb("beforeDOMElementCreation", {
                  assembler: tt,
                  params: jt
                });
                var bt = [];
                return tt((function(tt) {
                  Array.isArray(tt) ? tt.map((function(tt) {
                    bt = bt.concat(tt.abstract)
                  })) : bt = bt.concat(tt.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(gj.cssPrefix, "-layers")].concat(Jt(dt)).join(" ")
                  },
                  children: bt
                }]
              }))
            }
          }
        }
      },
      Ud = {
        mixout: function() {
          return {
            counter: function(tt) {
              var jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                bt = jt.title,
                dt = void 0 === bt ? null : bt,
                qt = jt.classes,
                Kt = void 0 === qt ? [] : qt,
                Wt = jt.attributes,
                Dt = void 0 === Wt ? {} : Wt,
                Ct = jt.styles,
                Vt = void 0 === Ct ? {} : Ct;
              return Ab({
                type: "counter",
                content: tt
              }, (function() {
                return Eb("beforeDOMElementCreation", {
                    content: tt,
                    params: jt
                  }),
                  function(tt) {
                    var jt = tt.content,
                      bt = tt.extra,
                      dt = Qt(Qt({}, bt.attributes), {}, {
                        class: bt.classes.join(" ")
                      }),
                      qt = wj(bt.styles);
                    qt.length > 0 && (dt.style = qt);
                    var Kt = [];
                    return Kt.push({
                      tag: "span",
                      attributes: dt,
                      children: [jt]
                    }), Kt
                  }({
                    content: tt.toString(),
                    title: dt,
                    extra: {
                      attributes: Dt,
                      styles: Vt,
                      classes: ["".concat(gj.cssPrefix, "-layers-counter")].concat(Jt(Kt))
                    }
                  })
              }))
            }
          }
        }
      },
      Gd = {
        mixout: function() {
          return {
            text: function(tt) {
              var jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                bt = jt.transform,
                dt = void 0 === bt ? Fj : bt,
                qt = jt.classes,
                Kt = void 0 === qt ? [] : qt,
                Wt = jt.attributes,
                Dt = void 0 === Wt ? {} : Wt,
                Ct = jt.styles,
                Vt = void 0 === Ct ? {} : Ct;
              return Ab({
                type: "text",
                content: tt
              }, (function() {
                return Eb("beforeDOMElementCreation", {
                  content: tt,
                  params: jt
                }), jd({
                  content: tt,
                  transform: Qt(Qt({}, Fj), dt),
                  extra: {
                    attributes: Dt,
                    styles: Vt,
                    classes: ["".concat(gj.cssPrefix, "-layers-text")].concat(Jt(Kt))
                  }
                })
              }))
            }
          }
        },
        provides: function(tt) {
          tt.generateLayersText = function(tt, jt) {
            var bt = jt.transform,
              dt = jt.extra,
              qt = null,
              Kt = null;
            if (Mt) {
              var Wt = parseInt(getComputedStyle(tt).fontSize, 10),
                Dt = tt.getBoundingClientRect();
              qt = Dt.width / Wt, Kt = Dt.height / Wt
            }
            return Promise.resolve([tt, jd({
              content: tt.innerHTML,
              width: qt,
              height: Kt,
              transform: bt,
              extra: dt,
              watchable: !0
            })])
          }
        }
      },
      xd = new RegExp('"', "ug"),
      hd = [1105920, 1112319],
      Zd = Qt(Qt(Qt(Qt({}, {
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
      Pd = Object.keys(Zd).reduce((function(tt, jt) {
        return tt[jt.toLowerCase()] = Zd[jt], tt
      }), {}),
      ud = Object.keys(Pd).reduce((function(tt, jt) {
        var bt = Pd[jt];
        return tt[jt] = bt[900] || Jt(Object.entries(bt))[0][1], tt
      }), {});

    function gd(tt, jt) {
      var bt = "".concat("data-fa-pseudo-element-pending").concat(jt.replace(":", "-"));
      return new Promise((function(dt, qt) {
        if (null !== tt.getAttribute(bt)) return dt();
        var Kt = Lj(tt.children).filter((function(tt) {
            return tt.getAttribute(rj) === jt
          }))[0],
          Wt = Yt.getComputedStyle(tt, jt),
          Dt = Wt.getPropertyValue("font-family"),
          Ct = Dt.match(Uj),
          Vt = Wt.getPropertyValue("font-weight"),
          pt = Wt.getPropertyValue("content");
        if (Kt && !Ct) return tt.removeChild(Kt), dt();
        if (Ct && "none" !== pt && "" !== pt) {
          var It = Wt.getPropertyValue("content"),
            Tt = function(tt, jt) {
              var bt = tt.replace(/^['"]|['"]$/g, "").toLowerCase(),
                dt = parseInt(jt),
                qt = isNaN(dt) ? "normal" : dt;
              return (Pd[bt] || {})[qt] || ud[bt]
            }(Dt, Vt),
            nt = function(tt) {
              return Vb(Jt(tt.replace(xd, ""))[0] || "")
            }(It),
            ot = Ct[0].startsWith("FontAwesome"),
            rt = function(tt) {
              var jt = tt.getPropertyValue("font-feature-settings").includes("ss01"),
                bt = tt.getPropertyValue("content").replace(xd, ""),
                dt = bt.codePointAt(0),
                qt = dt >= hd[0] && dt <= hd[1],
                Kt = 2 === bt.length && bt[0] === bt[1];
              return qt || Kt || jt
            }(Wt),
            it = Sb(Tt, nt),
            Rt = it;
          if (ot) {
            var zt = function(tt) {
              var jt = Bb[tt],
                bt = Sb("fas", tt);
              return jt || (bt ? {
                prefix: "fas",
                iconName: bt
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(nt);
            zt.iconName && zt.prefix && (it = zt.iconName, Tt = zt.prefix)
          }
          if (!it || rt || Kt && Kt.getAttribute(ij) === Tt && Kt.getAttribute(Rj) === Rt) dt();
          else {
            tt.setAttribute(bt, Rt), Kt && tt.removeChild(Kt);
            var lt = {
                iconName: null,
                prefix: null,
                transform: Fj,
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
              Bt = lt.extra;
            Bt.attributes[rj] = jt, Kd(it, Tt).then((function(qt) {
              var Kt = td(Qt(Qt({}, lt), {}, {
                  icons: {
                    main: qt,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Tt,
                  iconName: Rt,
                  extra: Bt,
                  watchable: !0
                })),
                Wt = Nt.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === jt ? tt.insertBefore(Wt, tt.firstChild) : tt.appendChild(Wt), Wt.outerHTML = Kt.map((function(tt) {
                return Qb(tt)
              })).join("\n"), tt.removeAttribute(bt), dt()
            })).catch(qt)
          }
        } else dt()
      }))
    }

    function Xd(tt) {
      return Promise.all([gd(tt, "::before"), gd(tt, "::after")])
    }

    function Ed(tt) {
      return tt.parentNode !== document.head && !~lj.indexOf(tt.tagName.toUpperCase()) && !tt.getAttribute(rj) && (!tt.parentNode || "svg" !== tt.parentNode.tagName)
    }
    var Fd = function(tt) {
        return !!tt && Bj.some((function(jt) {
          return tt.includes(jt)
        }))
      },
      yd = function(tt) {
        if (!tt) return [];
        var jt = new Set,
          bt = tt.split(/,(?![^()]*\))/).map((function(tt) {
            return tt.trim()
          }));
        bt = bt.flatMap((function(tt) {
          return tt.includes("(") ? tt : tt.split(",").map((function(tt) {
            return tt.trim()
          }))
        }));
        var dt, qt = Kt(bt);
        try {
          for (qt.s(); !(dt = qt.n()).done;) {
            var Wt = dt.value;
            if (Fd(Wt)) {
              var Dt = Bj.reduce((function(tt, jt) {
                return tt.replace(jt, "")
              }), Wt);
              "" !== Dt && "*" !== Dt && jt.add(Dt)
            }
          }
        } catch (Qt) {
          qt.e(Qt)
        } finally {
          qt.f()
        }
        return jt
      };

    function Ld(tt) {
      if (St) {
        var jt;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) jt = tt;
        else if (gj.searchPseudoElementsFullScan) jt = tt.querySelectorAll("*");
        else {
          var bt, dt = new Set,
            qt = Kt(document.styleSheets);
          try {
            for (qt.s(); !(bt = qt.n()).done;) {
              var Wt = bt.value;
              try {
                var Dt, Qt = Kt(Wt.cssRules);
                try {
                  for (Qt.s(); !(Dt = Qt.n()).done;) {
                    var Ct, Jt = Dt.value,
                      Vt = Kt(yd(Jt.selectorText));
                    try {
                      for (Vt.s(); !(Ct = Vt.n()).done;) {
                        var pt = Ct.value;
                        dt.add(pt)
                      }
                    } catch (Tt) {
                      Vt.e(Tt)
                    } finally {
                      Vt.f()
                    }
                  }
                } catch (Tt) {
                  Qt.e(Tt)
                } finally {
                  Qt.f()
                }
              } catch (nt) {
                gj.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Wt.href, " (").concat(nt.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Tt) {
            qt.e(Tt)
          } finally {
            qt.f()
          }
          if (!dt.size) return;
          var It = Array.from(dt).join(", ");
          try {
            jt = tt.querySelectorAll(It)
          } catch (ot) {}
        }
        return new Promise((function(tt, bt) {
          var dt = Lj(jt).filter(Ed).map(Xd),
            qt = Jd("searchPseudoElements");
          ld(), Promise.all(dt).then((function() {
            qt(), Bd(), tt()
          })).catch((function() {
            qt(), Bd(), bt()
          }))
        }))
      }
    }
    var kd = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(tt) {
              return tt.pseudoElementsCallback = Ld, tt
            }
          }
        },
        provides: function(tt) {
          tt.pseudoElements2svg = function(tt) {
            var jt = tt.node,
              bt = void 0 === jt ? Nt : jt;
            gj.searchPseudoElements && Ld(bt)
          }
        }
      },
      fd = !1,
      wd = function(tt) {
        return tt.toLowerCase().split(" ").reduce((function(tt, jt) {
          var bt = jt.toLowerCase().split("-"),
            dt = bt[0],
            qt = bt.slice(1).join("-");
          if (dt && "h" === qt) return tt.flipX = !0, tt;
          if (dt && "v" === qt) return tt.flipY = !0, tt;
          if (qt = parseFloat(qt), isNaN(qt)) return tt;
          switch (dt) {
            case "grow":
              tt.size = tt.size + qt;
              break;
            case "shrink":
              tt.size = tt.size - qt;
              break;
            case "left":
              tt.x = tt.x - qt;
              break;
            case "right":
              tt.x = tt.x + qt;
              break;
            case "up":
              tt.y = tt.y - qt;
              break;
            case "down":
              tt.y = tt.y + qt;
              break;
            case "rotate":
              tt.rotate = tt.rotate + qt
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
      Ad = {
        mixout: function() {
          return {
            parse: {
              transform: function(tt) {
                return wd(tt)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(tt, jt) {
              var bt = jt.getAttribute("data-fa-transform");
              return bt && (tt.transform = wd(bt)), tt
            }
          }
        },
        provides: function(tt) {
          tt.generateAbstractTransformGrouping = function(tt) {
            var jt = tt.main,
              bt = tt.transform,
              dt = tt.containerWidth,
              qt = tt.iconWidth,
              Kt = {
                transform: "translate(".concat(dt / 2, " 256)")
              },
              Wt = "translate(".concat(32 * bt.x, ", ").concat(32 * bt.y, ") "),
              Dt = "scale(".concat(bt.size / 16 * (bt.flipX ? -1 : 1), ", ").concat(bt.size / 16 * (bt.flipY ? -1 : 1), ") "),
              Ct = "rotate(".concat(bt.rotate, " 0 0)"),
              Jt = {
                outer: Kt,
                inner: {
                  transform: "".concat(Wt, " ").concat(Dt, " ").concat(Ct)
                },
                path: {
                  transform: "translate(".concat(qt / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Qt({}, Jt.outer),
              children: [{
                tag: "g",
                attributes: Qt({}, Jt.inner),
                children: [{
                  tag: jt.icon.tag,
                  children: jt.icon.children,
                  attributes: Qt(Qt({}, jt.icon.attributes), Jt.path)
                }]
              }]
            }
          }
        }
      },
      tq = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function jq(tt) {
      var jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return tt.attributes && (tt.attributes.fill || jt) && (tt.attributes.fill = "black"), tt
    }
    var bq = {
        hooks: function() {
          return {
            parseNodeAttributes: function(tt, jt) {
              var bt = jt.getAttribute("data-fa-mask"),
                dt = bt ? Ub(bt.split(" ").map((function(tt) {
                  return tt.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return dt.prefix || (dt.prefix = cb()), tt.mask = dt, tt.maskId = jt.getAttribute("data-fa-mask-id"), tt
            }
          }
        },
        provides: function(tt) {
          tt.generateAbstractMask = function(tt) {
            var jt, bt = tt.children,
              dt = tt.attributes,
              qt = tt.main,
              Kt = tt.mask,
              Wt = tt.maskId,
              Dt = tt.transform,
              Ct = qt.width,
              Jt = qt.icon,
              Vt = Kt.width,
              pt = Kt.icon,
              It = function(tt) {
                var jt = tt.transform,
                  bt = tt.containerWidth,
                  dt = tt.iconWidth,
                  qt = {
                    transform: "translate(".concat(bt / 2, " 256)")
                  },
                  Kt = "translate(".concat(32 * jt.x, ", ").concat(32 * jt.y, ") "),
                  Wt = "scale(".concat(jt.size / 16 * (jt.flipX ? -1 : 1), ", ").concat(jt.size / 16 * (jt.flipY ? -1 : 1), ") "),
                  Dt = "rotate(".concat(jt.rotate, " 0 0)");
                return {
                  outer: qt,
                  inner: {
                    transform: "".concat(Kt, " ").concat(Wt, " ").concat(Dt)
                  },
                  path: {
                    transform: "translate(".concat(dt / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Dt,
                containerWidth: Vt,
                iconWidth: Ct
              }),
              Tt = {
                tag: "rect",
                attributes: Qt(Qt({}, tq), {}, {
                  fill: "white"
                })
              },
              nt = Jt.children ? {
                children: Jt.children.map(jq)
              } : {},
              ot = {
                tag: "g",
                attributes: Qt({}, It.inner),
                children: [jq(Qt({
                  tag: Jt.tag,
                  attributes: Qt(Qt({}, Jt.attributes), It.path)
                }, nt))]
              },
              rt = {
                tag: "g",
                attributes: Qt({}, It.outer),
                children: [ot]
              },
              it = "mask-".concat(Wt || yj()),
              Rt = "clip-".concat(Wt || yj()),
              zt = {
                tag: "mask",
                attributes: Qt(Qt({}, tq), {}, {
                  id: it,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Tt, rt]
              },
              lt = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Rt
                  },
                  children: (jt = pt, "g" === jt.tag ? jt.children : [jt])
                }, zt]
              };
            return bt.push(lt, {
              tag: "rect",
              attributes: Qt({
                fill: "currentColor",
                "clip-path": "url(#".concat(Rt, ")"),
                mask: "url(#".concat(it, ")")
              }, tq)
            }), {
              children: bt,
              attributes: dt
            }
          }
        }
      },
      dq = {
        provides: function(tt) {
          var jt = !1;
          Yt.matchMedia && (jt = Yt.matchMedia("(prefers-reduced-motion: reduce)").matches), tt.missingIconAbstract = function() {
            var tt = [],
              bt = {
                fill: "currentColor"
              },
              dt = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            tt.push({
              tag: "path",
              attributes: Qt(Qt({}, bt), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var qt = Qt(Qt({}, dt), {}, {
                attributeName: "opacity"
              }),
              Kt = {
                tag: "circle",
                attributes: Qt(Qt({}, bt), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return jt || Kt.children.push({
              tag: "animate",
              attributes: Qt(Qt({}, dt), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Qt(Qt({}, qt), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), tt.push(Kt), tt.push({
              tag: "path",
              attributes: Qt(Qt({}, bt), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: jt ? [] : [{
                tag: "animate",
                attributes: Qt(Qt({}, qt), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), jt || tt.push({
              tag: "path",
              attributes: Qt(Qt({}, bt), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Qt(Qt({}, qt), {}, {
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
    ! function(tt, jt) {
      var bt = jt.mixoutsTo;
      Zb = tt, Pb = {}, Object.keys(ub).forEach((function(tt) {
        -1 === gb.indexOf(tt) && delete ub[tt]
      })), Zb.forEach((function(tt) {
        var jt = tt.mixout ? tt.mixout() : {};
        if (Object.keys(jt).forEach((function(tt) {
            "function" === typeof jt[tt] && (bt[tt] = jt[tt]), "object" === pt(jt[tt]) && Object.keys(jt[tt]).forEach((function(dt) {
              bt[tt] || (bt[tt] = {}), bt[tt][dt] = jt[tt][dt]
            }))
          })), tt.hooks) {
          var dt = tt.hooks();
          Object.keys(dt).forEach((function(tt) {
            Pb[tt] || (Pb[tt] = []), Pb[tt].push(dt[tt])
          }))
        }
        tt.provides && tt.provides(ub)
      }))
    }([db, md, ed, Ud, Gd, kd, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              ld(), fd = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Nd(Xb("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Yd && Yd.disconnect()
          },
          watch: function(tt) {
            var jt = tt.observeMutationsRoot;
            fd ? Bd() : Nd(Xb("mutationObserverCallbacks", {
              observeMutationsRoot: jt
            }))
          }
        }
      }
    }, Ad, bq, dq, {
      hooks: function() {
        return {
          parseNodeAttributes: function(tt, jt) {
            var bt = jt.getAttribute("data-fa-symbol"),
              dt = null !== bt && ("" === bt || bt);
            return tt.symbol = dt, tt
          }
        }
      }
    }], {
      mixoutsTo: fb
    });
    var qq = fb.noAuto,
      Kq = fb.config,
      Wq = fb.library,
      Dq = fb.dom,
      aq = fb.parse,
      Qq = fb.findIconDefinition,
      Cq = fb.toHtml,
      Jq = fb.icon,
      Vq = fb.layer,
      pq = fb.text,
      Iq = fb.counter
  },
  7736: tt => {
    tt.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);