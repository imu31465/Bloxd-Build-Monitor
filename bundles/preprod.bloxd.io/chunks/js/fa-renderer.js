/*! For license information please see wzxp2c.fa-renderer.cea69554.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  9477: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      FontAwesomeIcon: () => Fp
    });
    var Zp = gp(9468),
      Tp = gp(7600),
      zp = gp.n(Tp),
      Op = gp(64);

    function Dp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function ap(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp, op) {
          if ("object" != typeof pp || !pp) return pp;
          var gp = pp[Symbol.toPrimitive];
          if (void 0 !== gp) {
            var Zp = gp.call(pp, op || "default");
            if ("object" != typeof Zp) return Zp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === op ? String : Number)(pp)
        }(pp, "string");
        return "symbol" == typeof op ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Bp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Ip(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Bp(Object(gp), !0).forEach((function(op) {
          ap(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Bp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function lp(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || qp(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bp(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return Dp(pp)
      }(pp) || function(pp) {
        if ("undefined" != typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || qp(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jp(pp) {
      return jp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, jp(pp)
    }

    function qp(pp, op) {
      if (pp) {
        if ("string" == typeof pp) return Dp(pp, op);
        var gp = {}.toString.call(pp).slice(8, -1);
        return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? Dp(pp, op) : void 0
      }
    }
    var Cp;
    try {
      var ip = gp(9486);
      Cp = ip.version
    } catch (yp) {
      Cp = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function Up(pp) {
      var op = pp.beat,
        gp = pp.fade,
        Zp = pp.beatFade,
        Tp = pp.bounce,
        zp = pp.shake,
        Op = pp.flash,
        Dp = pp.spin,
        Bp = pp.spinPulse,
        Ip = pp.spinReverse,
        bp = pp.pulse,
        jp = pp.fixedWidth,
        qp = pp.inverse,
        ip = pp.border,
        Up = pp.listItem,
        rp = pp.flip,
        dp = pp.size,
        Vp = pp.rotation,
        vp = pp.pull,
        Sp = pp.swapOpacity,
        Rp = pp.rotateBy,
        Fp = pp.widthAuto,
        Ap = function(pp, op) {
          for (var gp = lp(pp.split("-"), 2), Zp = gp[0], Tp = gp[1], zp = lp(op.split("-"), 2), Op = zp[0], Dp = zp[1], ap = Zp.split("."), Bp = Op.split("."), Ip = 0; Ip < Math.max(ap.length, Bp.length); Ip++) {
            var bp = ap[Ip] || "0",
              jp = Bp[Ip] || "0",
              qp = parseInt(bp, 10),
              Cp = parseInt(jp, 10);
            if (qp !== Cp) return qp > Cp
          }
          for (var ip = 0; ip < Math.max(ap.length, Bp.length); ip++) {
            var Up = ap[ip] || "0",
              rp = Bp[ip] || "0";
            if (Up !== rp && Up.length !== rp.length) return Up.length < rp.length
          }
          return !(Tp && !Dp)
        }(Cp, "7.0.0"),
        yp = ap(ap(ap(ap(ap(ap({
          "fa-beat": op,
          "fa-fade": gp,
          "fa-beat-fade": Zp,
          "fa-bounce": Tp,
          "fa-shake": zp,
          "fa-flash": Op,
          "fa-spin": Dp,
          "fa-spin-reverse": Ip,
          "fa-spin-pulse": Bp,
          "fa-pulse": bp,
          "fa-fw": jp,
          "fa-inverse": qp,
          "fa-border": ip,
          "fa-li": Up,
          "fa-flip": !0 === rp,
          "fa-flip-horizontal": "horizontal" === rp || "both" === rp,
          "fa-flip-vertical": "vertical" === rp || "both" === rp
        }, "fa-".concat(dp), "undefined" !== typeof dp && null !== dp), "fa-rotate-".concat(Vp), "undefined" !== typeof Vp && null !== Vp && 0 !== Vp), "fa-pull-".concat(vp), "undefined" !== typeof vp && null !== vp), "fa-swap-opacity", Sp), "fa-rotate-by", Ap && Rp), "fa-width-auto", Ap && Fp);
      return Object.keys(yp).map((function(pp) {
        return yp[pp] ? pp : null
      })).filter((function(pp) {
        return pp
      }))
    }

    function rp(pp) {
      return op = pp, (op -= 0) === op ? pp : (pp = pp.replace(/[\-_\s]+(.)?/g, (function(pp, op) {
        return op ? op.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + pp.substr(1);
      var op
    }
    var dp = ["style"];
    var Vp = !1;
    try {
      Vp = !0
    } catch (yp) {}

    function vp(pp) {
      return pp && "object" === jp(pp) && pp.prefix && pp.iconName && pp.icon ? pp : Zp.parse.icon ? Zp.parse.icon(pp) : null === pp ? null : pp && "object" === jp(pp) && pp.prefix && pp.iconName ? pp : Array.isArray(pp) && 2 === pp.length ? {
        prefix: pp[0],
        iconName: pp[1]
      } : "string" === typeof pp ? {
        prefix: "fas",
        iconName: pp
      } : void 0
    }

    function Sp(pp, op) {
      return Array.isArray(op) && op.length > 0 || !Array.isArray(op) && op ? ap({}, pp, op) : {}
    }
    var Rp = {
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
      Fp = Op.forwardRef((function(pp, op) {
        var gp = Ip(Ip({}, Rp), pp),
          Tp = gp.icon,
          zp = gp.mask,
          Op = gp.symbol,
          Dp = gp.className,
          ap = gp.title,
          Bp = gp.titleId,
          lp = gp.maskId,
          jp = vp(Tp),
          qp = Sp("classes", [].concat(bp(Up(gp)), bp((Dp || "").split(" ")))),
          Cp = Sp("transform", "string" === typeof gp.transform ? Zp.parse.transform(gp.transform) : gp.transform),
          ip = Sp("mask", vp(zp)),
          rp = (0, Zp.icon)(jp, Ip(Ip(Ip(Ip({}, qp), Cp), ip), {}, {
            symbol: Op,
            title: ap,
            titleId: Bp,
            maskId: lp
          }));
        if (!rp) return function() {
          var pp;
          !Vp && console && "function" === typeof console.error && (pp = console).error.apply(pp, arguments)
        }("Could not find icon", jp), null;
        var dp = rp.abstract,
          Fp = {
            ref: op
          };
        return Object.keys(gp).forEach((function(pp) {
          Rp.hasOwnProperty(pp) || (Fp[pp] = gp[pp])
        })), Ap(dp[0], Fp)
      }));
    Fp.displayName = "FontAwesomeIcon", Fp.propTypes = {
      beat: zp().bool,
      border: zp().bool,
      beatFade: zp().bool,
      bounce: zp().bool,
      className: zp().string,
      fade: zp().bool,
      flash: zp().bool,
      mask: zp().oneOfType([zp().object, zp().array, zp().string]),
      maskId: zp().string,
      fixedWidth: zp().bool,
      inverse: zp().bool,
      flip: zp().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: zp().oneOfType([zp().object, zp().array, zp().string]),
      listItem: zp().bool,
      pull: zp().oneOf(["right", "left"]),
      pulse: zp().bool,
      rotation: zp().oneOf([0, 90, 180, 270]),
      rotateBy: zp().bool,
      shake: zp().bool,
      size: zp().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: zp().bool,
      spinPulse: zp().bool,
      spinReverse: zp().bool,
      symbol: zp().oneOfType([zp().bool, zp().string]),
      title: zp().string,
      titleId: zp().string,
      transform: zp().oneOfType([zp().string, zp().object]),
      swapOpacity: zp().bool,
      widthAuto: zp().bool
    };
    var Ap = function pp(op, gp) {
      var Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof gp) return gp;
      var Tp = (gp.children || []).map((function(gp) {
          return pp(op, gp)
        })),
        zp = Object.keys(gp.attributes || {}).reduce((function(pp, op) {
          var Zp = gp.attributes[op];
          switch (op) {
            case "class":
              pp.attrs.className = Zp, delete gp.attributes.class;
              break;
            case "style":
              pp.attrs.style = Zp.split(";").map((function(pp) {
                return pp.trim()
              })).filter((function(pp) {
                return pp
              })).reduce((function(pp, op) {
                var gp, Zp = op.indexOf(":"),
                  Tp = rp(op.slice(0, Zp)),
                  zp = op.slice(Zp + 1).trim();
                return Tp.startsWith("webkit") ? pp[(gp = Tp, gp.charAt(0).toUpperCase() + gp.slice(1))] = zp : pp[Tp] = zp, pp
              }), {});
              break;
            default:
              0 === op.indexOf("aria-") || 0 === op.indexOf("data-") ? pp.attrs[op.toLowerCase()] = Zp : pp.attrs[rp(op)] = Zp
          }
          return pp
        }), {
          attrs: {}
        }),
        Op = Zp.style,
        Dp = void 0 === Op ? {} : Op,
        ap = function(pp, op) {
          if (null == pp) return {};
          var gp, Zp, Tp = function(pp, op) {
            if (null == pp) return {};
            var gp = {};
            for (var Zp in pp)
              if ({}.hasOwnProperty.call(pp, Zp)) {
                if (-1 !== op.indexOf(Zp)) continue;
                gp[Zp] = pp[Zp]
              } return gp
          }(pp, op);
          if (Object.getOwnPropertySymbols) {
            var zp = Object.getOwnPropertySymbols(pp);
            for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], -1 === op.indexOf(gp) && {}.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
          }
          return Tp
        }(Zp, dp);
      return zp.attrs.style = Ip(Ip({}, zp.attrs.style), Dp), op.apply(void 0, [gp.tag, Ip(Ip({}, zp.attrs), ap)].concat(bp(Tp)))
    }.bind(null, Op.createElement)
  },
  7603: (pp, op, gp) => {
    var Zp = gp(7610);

    function Tp() {}

    function zp() {}
    zp.resetWarningCache = Tp, pp.exports = function() {
      function pp(pp, op, gp, Tp, zp, Op) {
        if (Op !== Zp) {
          var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Dp.name = "Invariant Violation", Dp
        }
      }

      function op() {
        return pp
      }
      pp.isRequired = pp;
      var gp = {
        array: pp,
        bigint: pp,
        bool: pp,
        func: pp,
        number: pp,
        object: pp,
        string: pp,
        symbol: pp,
        any: pp,
        arrayOf: op,
        element: pp,
        elementType: pp,
        instanceOf: op,
        node: pp,
        objectOf: op,
        oneOf: op,
        oneOfType: op,
        shape: op,
        exact: op,
        checkPropTypes: zp,
        resetWarningCache: Tp
      };
      return gp.PropTypes = gp, gp
    }
  },
  7600: (pp, op, gp) => {
    pp.exports = gp(7603)()
  },
  7610: pp => {
    pp.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9468: (pp, op, gp) => {
    function Zp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function Tp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, lp(Zp.key), Zp)
      }
    }

    function zp(pp, op) {
      var gp = "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
      if (!gp) {
        if (Array.isArray(pp) || (gp = jp(pp)) || op && pp && "number" == typeof pp.length) {
          gp && (pp = gp);
          var Zp = 0,
            Tp = function() {};
          return {
            s: Tp,
            n: function() {
              return Zp >= pp.length ? {
                done: !0
              } : {
                done: !1,
                value: pp[Zp++]
              }
            },
            e: function(pp) {
              throw pp
            },
            f: Tp
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var zp, Op = !0,
        Dp = !1;
      return {
        s: function() {
          gp = gp.call(pp)
        },
        n: function() {
          var pp = gp.next();
          return Op = pp.done, pp
        },
        e: function(pp) {
          Dp = !0, zp = pp
        },
        f: function() {
          try {
            Op || null == gp.return || gp.return()
          } finally {
            if (Dp) throw zp
          }
        }
      }
    }

    function Op(pp, op, gp) {
      return (op = lp(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Dp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function ap(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Dp(Object(gp), !0).forEach((function(op) {
          Op(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Dp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Bp(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" != typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null != gp) {
          var Zp, Tp, zp, Op, Dp = [],
            ap = !0,
            Bp = !1;
          try {
            if (zp = (gp = gp.call(pp)).next, 0 === op) {
              if (Object(gp) !== gp) return;
              ap = !1
            } else
              for (; !(ap = (Zp = zp.call(gp)).done) && (Dp.push(Zp.value), Dp.length !== op); ap = !0);
          } catch (pp) {
            Bp = !0, Tp = pp
          } finally {
            try {
              if (!ap && null != gp.return && (Op = gp.return(), Object(Op) !== Op)) return
            } finally {
              if (Bp) throw Tp
            }
          }
          return Dp
        }
      }(pp, op) || jp(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ip(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return Zp(pp)
      }(pp) || function(pp) {
        if ("undefined" != typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || jp(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lp(pp) {
      var op = function(pp, op) {
        if ("object" != typeof pp || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != typeof Zp) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == typeof op ? op : op + ""
    }

    function bp(pp) {
      return bp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, bp(pp)
    }

    function jp(pp, op) {
      if (pp) {
        if ("string" == typeof pp) return Zp(pp, op);
        var gp = {}.toString.call(pp).slice(8, -1);
        return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? Zp(pp, op) : void 0
      }
    }
    gp.r(op), gp.d(op, {
      api: () => Ng,
      config: () => zT,
      counter: () => qT,
      dom: () => DT,
      findIconDefinition: () => BT,
      icon: () => lT,
      layer: () => bT,
      library: () => OT,
      noAuto: () => TT,
      parse: () => aT,
      text: () => jT,
      toHtml: () => IT
    });
    var qp = function() {},
      Cp = {},
      ip = {},
      Up = null,
      rp = {
        mark: qp,
        measure: qp
      };
    try {
      "undefined" !== typeof window && (Cp = window), "undefined" !== typeof document && (ip = document), "undefined" !== typeof MutationObserver && (Up = MutationObserver), "undefined" !== typeof performance && (rp = performance)
    } catch (xp) {}
    var dp, Vp, vp = (Cp.navigator || {}).userAgent,
      Sp = void 0 === vp ? "" : vp,
      Rp = Cp,
      Fp = ip,
      Ap = Up,
      yp = rp,
      sp = (Rp.document, !!Fp.documentElement && !!Fp.head && "function" === typeof Fp.addEventListener && "function" === typeof Fp.createElement),
      Jp = ~Sp.indexOf("MSIE") || ~Sp.indexOf("Trident/"),
      Lp = {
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
      kp = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Mp = "classic",
      np = "duotone",
      Xp = "sharp",
      mp = "sharp-duotone",
      Wp = "chisel",
      cp = "etch",
      Gp = "graphite",
      wp = "jelly",
      Pp = "jelly-duo",
      Hp = "jelly-fill",
      Yp = "notdog",
      xp = "notdog-duo",
      Qp = "slab",
      Ep = "slab-press",
      hp = "thumbprint",
      tp = "utility",
      ep = "utility-duo",
      fp = "utility-fill",
      Kp = "whiteboard",
      Np = [Mp, np, Xp, mp, Wp, cp, Gp, wp, Pp, Hp, Yp, xp, Qp, Ep, hp, tp, ep, fp, Kp],
      po = (Op(Op(Op(Op(Op(Op(Op(Op(Op(Op(dp = {}, Mp, "Classic"), np, "Duotone"), Xp, "Sharp"), mp, "Sharp Duotone"), Wp, "Chisel"), cp, "Etch"), Gp, "Graphite"), wp, "Jelly"), Pp, "Jelly Duo"), Hp, "Jelly Fill"), Op(Op(Op(Op(Op(Op(Op(Op(Op(dp, Yp, "Notdog"), xp, "Notdog Duo"), Qp, "Slab"), Ep, "Slab Press"), hp, "Thumbprint"), tp, "Utility"), ep, "Utility Duo"), fp, "Utility Fill"), Kp, "Whiteboard"), new Map([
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
      oo = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      go = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Zo = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      To = (Op(Op({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      zo = {
        "kit-duotone": "fakd"
      },
      Oo = "duotone-group",
      Do = "swap-opacity",
      ao = "primary",
      Bo = "secondary",
      Io = (Op(Op(Op(Op(Op(Op(Op(Op(Op(Op(Vp = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Op(Op(Op(Op(Op(Op(Op(Op(Op(Vp, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Op(Op({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      bo = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      jo = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      qo = jo.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Co = [].concat(Ip(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Oo, Do, ao, Bo]).concat(jo.map((function(pp) {
        return "".concat(pp, "x")
      }))).concat(qo.map((function(pp) {
        return "w-".concat(pp)
      }))),
      io = "___FONT_AWESOME___",
      Uo = "svg-inline--fa",
      ro = "data-fa-i2svg",
      Vo = "data-fa-pseudo-element",
      vo = "data-prefix",
      So = "data-icon",
      Ro = "fontawesome-i2svg",
      Fo = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Ao = ["::before", "::after", ":before", ":after"],
      yo = function() {
        try {
          return !0
        } catch (pp) {
          return !1
        }
      }();

    function so(pp) {
      return new Proxy(pp, {
        get: function(pp, op) {
          return op in pp ? pp[op] : pp[Mp]
        }
      })
    }
    var Jo = ap({}, Lp);
    Jo[Mp] = ap(ap(ap(ap({}, {
      "fa-duotone": "duotone"
    }), Lp[Mp]), go), Zo);
    var Lo = so(Jo),
      ko = ap({}, {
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
    ko[Mp] = ap(ap(ap(ap({}, {
      duotone: "fad"
    }), ko[Mp]), To), zo);
    var Mo = so(ko),
      no = ap({}, Io);
    no[Mp] = ap(ap({}, no[Mp]), {
      fak: "fa-kit"
    });
    var Xo = so(no),
      mo = ap({}, {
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
    mo[Mp] = ap(ap({}, mo[Mp]), {
      "fa-kit": "fak"
    });
    so(mo);
    var Wo = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      co = "fa-layers-text",
      Go = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      wo = (so(ap({}, {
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
      Po = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      Ho = [].concat(Ip(["kit"]), Ip(Co)),
      uo = Rp.FontAwesomeConfig || {};
    if (Fp && "function" === typeof Fp.querySelector) {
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
      ].forEach((function(pp) {
        var op = Bp(pp, 2),
          gp = op[0],
          Zp = op[1],
          Tp = function(pp) {
            return "" === pp || "false" !== pp && ("true" === pp || pp)
          }(function(pp) {
            var op = Fp.querySelector("script[" + pp + "]");
            if (op) return op.getAttribute(pp)
          }(gp));
        void 0 !== Tp && null !== Tp && (uo[Zp] = Tp)
      }))
    }
    var Yo = {
      styleDefault: "solid",
      familyDefault: Mp,
      cssPrefix: "fa",
      replacementClass: Uo,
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
    uo.familyPrefix && (uo.cssPrefix = uo.familyPrefix);
    var xo = ap(ap({}, Yo), uo);
    xo.autoReplaceSvg || (xo.observeMutations = !1);
    var Qo = {};
    Object.keys(Yo).forEach((function(pp) {
      Object.defineProperty(Qo, pp, {
        enumerable: !0,
        set: function(op) {
          xo[pp] = op, Eo.forEach((function(pp) {
            return pp(Qo)
          }))
        },
        get: function() {
          return xo[pp]
        }
      })
    })), Object.defineProperty(Qo, "familyPrefix", {
      enumerable: !0,
      set: function(pp) {
        xo.cssPrefix = pp, Eo.forEach((function(pp) {
          return pp(Qo)
        }))
      },
      get: function() {
        return xo.cssPrefix
      }
    }), Rp.FontAwesomeConfig = Qo;
    var Eo = [];
    var ho = 16,
      to = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function eo() {
      for (var pp = 12, op = ""; pp-- > 0;) op += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return op
    }

    function fo(pp) {
      for (var op = [], gp = (pp || []).length >>> 0; gp--;) op[gp] = pp[gp];
      return op
    }

    function Ko(pp) {
      return pp.classList ? fo(pp.classList) : (pp.getAttribute("class") || "").split(" ").filter((function(pp) {
        return pp
      }))
    }

    function No(pp) {
      return "".concat(pp).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function pg(pp) {
      return Object.keys(pp || {}).reduce((function(op, gp) {
        return op + "".concat(gp, ": ").concat(pp[gp].trim(), ";")
      }), "")
    }

    function og(pp) {
      return pp.size !== to.size || pp.x !== to.x || pp.y !== to.y || pp.rotate !== to.rotate || pp.flipX || pp.flipY
    }

    function gg() {
      var pp = "fa",
        op = Uo,
        gp = Qo.cssPrefix,
        Zp = Qo.replacementClass,
        Tp = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (gp !== pp || Zp !== op) {
        var zp = new RegExp("\\.".concat(pp, "\\-"), "g"),
          Op = new RegExp("\\--".concat(pp, "\\-"), "g"),
          Dp = new RegExp("\\.".concat(op), "g");
        Tp = Tp.replace(zp, ".".concat(gp, "-")).replace(Op, "--".concat(gp, "-")).replace(Dp, ".".concat(Zp))
      }
      return Tp
    }
    var Zg = !1;

    function Tg() {
      Qo.autoAddCss && !Zg && (! function(pp) {
        if (pp && sp) {
          var op = Fp.createElement("style");
          op.setAttribute("type", "text/css"), op.innerHTML = pp;
          for (var gp = Fp.head.childNodes, Zp = null, Tp = gp.length - 1; Tp > -1; Tp--) {
            var zp = gp[Tp],
              Op = (zp.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Op) > -1 && (Zp = zp)
          }
          Fp.head.insertBefore(op, Zp)
        }
      }(gg()), Zg = !0)
    }
    var zg = {
        mixout: function() {
          return {
            dom: {
              css: gg,
              insertCss: Tg
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Tg()
            },
            beforeI2svg: function() {
              Tg()
            }
          }
        }
      },
      Og = Rp || {};
    Og[io] || (Og[io] = {}), Og[io].styles || (Og[io].styles = {}), Og[io].hooks || (Og[io].hooks = {}), Og[io].shims || (Og[io].shims = []);
    var Dg = Og[io],
      ag = [],
      Bg = function() {
        Fp.removeEventListener("DOMContentLoaded", Bg), Ig = 1, ag.map((function(pp) {
          return pp()
        }))
      },
      Ig = !1;

    function lg(pp) {
      var op = pp.tag,
        gp = pp.attributes,
        Zp = void 0 === gp ? {} : gp,
        Tp = pp.children,
        zp = void 0 === Tp ? [] : Tp;
      return "string" === typeof pp ? No(pp) : "<".concat(op, " ").concat(function(pp) {
        return Object.keys(pp || {}).reduce((function(op, gp) {
          return op + "".concat(gp, '="').concat(No(pp[gp]), '" ')
        }), "").trim()
      }(Zp), ">").concat(zp.map(lg).join(""), "</").concat(op, ">")
    }

    function bg(pp, op, gp) {
      if (pp && pp[op] && pp[op][gp]) return {
        prefix: op,
        iconName: gp,
        icon: pp[op][gp]
      }
    }
    sp && ((Ig = (Fp.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Fp.readyState)) || Fp.addEventListener("DOMContentLoaded", Bg));
    var jg = function(pp, op, gp, Zp) {
      var Tp, zp, Op, Dp = Object.keys(pp),
        ap = Dp.length,
        Bp = void 0 !== Zp ? function(pp, op) {
          return function(gp, Zp, Tp, zp) {
            return pp.call(op, gp, Zp, Tp, zp)
          }
        }(op, Zp) : op;
      for (void 0 === gp ? (Tp = 1, Op = pp[Dp[0]]) : (Tp = 0, Op = gp); Tp < ap; Tp++) Op = Bp(Op, pp[zp = Dp[Tp]], zp, pp);
      return Op
    };

    function qg(pp) {
      return 1 !== Ip(pp).length ? null : pp.codePointAt(0).toString(16)
    }

    function Cg(pp) {
      return Object.keys(pp).reduce((function(op, gp) {
        var Zp = pp[gp];
        return !!Zp.icon ? op[Zp.iconName] = Zp.icon : op[gp] = Zp, op
      }), {})
    }

    function ig(pp, op) {
      var gp = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Zp = void 0 !== gp && gp,
        Tp = Cg(op);
      "function" !== typeof Dg.hooks.addPack || Zp ? Dg.styles[pp] = ap(ap({}, Dg.styles[pp] || {}), Tp) : Dg.hooks.addPack(pp, Cg(op)), "fas" === pp && ig("fa", op)
    }
    var Ug = Dg.styles,
      rg = Dg.shims,
      dg = Object.keys(Xo),
      Vg = dg.reduce((function(pp, op) {
        return pp[op] = Object.keys(Xo[op]), pp
      }), {}),
      vg = null,
      Sg = {},
      Rg = {},
      Fg = {},
      Ag = {},
      yg = {};

    function sg(pp, op) {
      var gp, Zp = op.split("-"),
        Tp = Zp[0],
        zp = Zp.slice(1).join("-");
      return Tp !== pp || "" === zp || (gp = zp, ~Ho.indexOf(gp)) ? null : zp
    }
    var Jg, Lg = function() {
      var pp = function(pp) {
        return jg(Ug, (function(op, gp, Zp) {
          return op[Zp] = jg(gp, pp, {}), op
        }), {})
      };
      Sg = pp((function(pp, op, gp) {
        (op[3] && (pp[op[3]] = gp), op[2]) && op[2].filter((function(pp) {
          return "number" === typeof pp
        })).forEach((function(op) {
          pp[op.toString(16)] = gp
        }));
        return pp
      })), Rg = pp((function(pp, op, gp) {
        (pp[gp] = gp, op[2]) && op[2].filter((function(pp) {
          return "string" === typeof pp
        })).forEach((function(op) {
          pp[op] = gp
        }));
        return pp
      })), yg = pp((function(pp, op, gp) {
        var Zp = op[2];
        return pp[gp] = gp, Zp.forEach((function(op) {
          pp[op] = gp
        })), pp
      }));
      var op = "far" in Ug || Qo.autoFetchSvg,
        gp = jg(rg, (function(pp, gp) {
          var Zp = gp[0],
            Tp = gp[1],
            zp = gp[2];
          return "far" !== Tp || op || (Tp = "fas"), "string" === typeof Zp && (pp.names[Zp] = {
            prefix: Tp,
            iconName: zp
          }), "number" === typeof Zp && (pp.unicodes[Zp.toString(16)] = {
            prefix: Tp,
            iconName: zp
          }), pp
        }), {
          names: {},
          unicodes: {}
        });
      Fg = gp.names, Ag = gp.unicodes, vg = mg(Qo.styleDefault, {
        family: Qo.familyDefault
      })
    };

    function kg(pp, op) {
      return (Sg[pp] || {})[op]
    }

    function Mg(pp, op) {
      return (yg[pp] || {})[op]
    }

    function ng(pp) {
      return Fg[pp] || {
        prefix: null,
        iconName: null
      }
    }

    function Xg() {
      return vg
    }
    Jg = function(pp) {
      vg = mg(pp.styleDefault, {
        family: Qo.familyDefault
      })
    }, Eo.push(Jg), Lg();

    function mg(pp) {
      var op = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        gp = void 0 === op ? Mp : op,
        Zp = Lo[gp][pp];
      if (gp === np && !pp) return "fad";
      var Tp = Mo[gp][pp] || Mo[gp][Zp],
        zp = pp in Dg.styles ? pp : null;
      return Tp || zp || null
    }

    function Wg(pp) {
      return pp.sort().filter((function(pp, op, gp) {
        return gp.indexOf(pp) === op
      }))
    }
    var cg = bo.concat(oo);

    function Gg(pp) {
      var op = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        gp = void 0 !== op && op,
        Zp = null,
        Tp = Wg(pp.filter((function(pp) {
          return cg.includes(pp)
        }))),
        zp = Wg(pp.filter((function(pp) {
          return !cg.includes(pp)
        }))),
        Op = Bp(Tp.filter((function(pp) {
          return Zp = pp, !kp.includes(pp)
        })), 1)[0],
        Dp = void 0 === Op ? null : Op,
        Ip = function(pp) {
          var op = Mp,
            gp = dg.reduce((function(pp, op) {
              return pp[op] = "".concat(Qo.cssPrefix, "-").concat(op), pp
            }), {});
          return Np.forEach((function(Zp) {
            (pp.includes(gp[Zp]) || pp.some((function(pp) {
              return Vg[Zp].includes(pp)
            }))) && (op = Zp)
          })), op
        }(Tp),
        lp = ap(ap({}, function(pp) {
          var op = [],
            gp = null;
          return pp.forEach((function(pp) {
            var Zp = sg(Qo.cssPrefix, pp);
            Zp ? gp = Zp : pp && op.push(pp)
          })), {
            iconName: gp,
            rest: op
          }
        }(zp)), {}, {
          prefix: mg(Dp, {
            family: Ip
          })
        });
      return ap(ap(ap({}, lp), function(pp) {
        var op = pp.values,
          gp = pp.family,
          Zp = pp.canonical,
          Tp = pp.givenPrefix,
          zp = void 0 === Tp ? "" : Tp,
          Op = pp.styles,
          Dp = void 0 === Op ? {} : Op,
          ap = pp.config,
          Bp = void 0 === ap ? {} : ap,
          Ip = gp === np,
          lp = op.includes("fa-duotone") || op.includes("fad"),
          bp = "duotone" === Bp.familyDefault,
          jp = "fad" === Zp.prefix || "fa-duotone" === Zp.prefix;
        !Ip && (lp || bp || jp) && (Zp.prefix = "fad");
        (op.includes("fa-brands") || op.includes("fab")) && (Zp.prefix = "fab");
        if (!Zp.prefix && wg.includes(gp)) {
          if (Object.keys(Dp).find((function(pp) {
              return Pg.includes(pp)
            })) || Bp.autoFetchSvg) {
            var qp = po.get(gp).defaultShortPrefixId;
            Zp.prefix = qp, Zp.iconName = Mg(Zp.prefix, Zp.iconName) || Zp.iconName
          }
        }
        "fa" !== Zp.prefix && "fa" !== zp || (Zp.prefix = Xg() || "fas");
        return Zp
      }({
        values: pp,
        family: Ip,
        styles: Ug,
        config: Qo,
        canonical: lp,
        givenPrefix: Zp
      })), function(pp, op, gp) {
        var Zp = gp.prefix,
          Tp = gp.iconName;
        if (pp || !Zp || !Tp) return {
          prefix: Zp,
          iconName: Tp
        };
        var zp = "fa" === op ? ng(Tp) : {},
          Op = Mg(Zp, Tp);
        Tp = zp.iconName || Op || Tp, "far" !== (Zp = zp.prefix || Zp) || Ug.far || !Ug.fas || Qo.autoFetchSvg || (Zp = "fas");
        return {
          prefix: Zp,
          iconName: Tp
        }
      }(gp, Zp, lp))
    }
    var wg = Np.filter((function(pp) {
        return pp !== Mp || pp !== np
      })),
      Pg = Object.keys(Io).filter((function(pp) {
        return pp !== Mp
      })).map((function(pp) {
        return Object.keys(Io[pp])
      })).flat();
    var Hg = function() {
        return function(pp, op, gp) {
          return op && Tp(pp.prototype, op), gp && Tp(pp, gp), Object.defineProperty(pp, "prototype", {
            writable: !1
          }), pp
        }((function pp() {
          ! function(pp, op) {
            if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
          }(this, pp), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var pp = this, op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
            var Tp = gp.reduce(this._pullDefinitions, {});
            Object.keys(Tp).forEach((function(op) {
              pp.definitions[op] = ap(ap({}, pp.definitions[op] || {}), Tp[op]), ig(op, Tp[op]);
              var gp = Xo[Mp][op];
              gp && ig(gp, Tp[op]), Lg()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(pp, op) {
            var gp = op.prefix && op.iconName && op.icon ? {
              0: op
            } : op;
            return Object.keys(gp).map((function(op) {
              var Zp = gp[op],
                Tp = Zp.prefix,
                zp = Zp.iconName,
                Op = Zp.icon,
                Dp = Op[2];
              pp[Tp] || (pp[Tp] = {}), Dp.length > 0 && Dp.forEach((function(op) {
                "string" === typeof op && (pp[Tp][op] = Op)
              })), pp[Tp][zp] = Op
            })), pp
          }
        }])
      }(),
      ug = [],
      Yg = {},
      xg = {},
      Qg = Object.keys(xg);

    function Eg(pp, op) {
      for (var gp = arguments.length, Zp = new Array(gp > 2 ? gp - 2 : 0), Tp = 2; Tp < gp; Tp++) Zp[Tp - 2] = arguments[Tp];
      return (Yg[pp] || []).forEach((function(pp) {
        op = pp.apply(null, [op].concat(Zp))
      })), op
    }

    function hg(pp) {
      for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
      (Yg[pp] || []).forEach((function(pp) {
        pp.apply(null, gp)
      }))
    }

    function tg() {
      var pp = arguments[0],
        op = Array.prototype.slice.call(arguments, 1);
      return xg[pp] ? xg[pp].apply(null, op) : void 0
    }

    function eg(pp) {
      "fa" === pp.prefix && (pp.prefix = "fas");
      var op = pp.iconName,
        gp = pp.prefix || Xg();
      if (op) return op = Mg(gp, op) || op, bg(fg.definitions, gp, op) || bg(Dg.styles, gp, op)
    }
    var fg = new Hg,
      Kg = {
        i2svg: function() {
          var pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return sp ? (hg("beforeI2svg", pp), tg("pseudoElements2svg", pp), tg("i2svg", pp)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var pp, op = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            gp = op.autoReplaceSvgRoot;
          !1 === Qo.autoReplaceSvg && (Qo.autoReplaceSvg = !0), Qo.observeMutations = !0, pp = function() {
            pZ({
              autoReplaceSvgRoot: gp
            }), hg("watch", op)
          }, sp && (Ig ? setTimeout(pp, 0) : ag.push(pp))
        }
      },
      Ng = {
        noAuto: function() {
          Qo.autoReplaceSvg = !1, Qo.observeMutations = !1, hg("noAuto")
        },
        config: Qo,
        dom: Kg,
        parse: {
          icon: function(pp) {
            if (null === pp) return null;
            if ("object" === bp(pp) && pp.prefix && pp.iconName) return {
              prefix: pp.prefix,
              iconName: Mg(pp.prefix, pp.iconName) || pp.iconName
            };
            if (Array.isArray(pp) && 2 === pp.length) {
              var op = 0 === pp[1].indexOf("fa-") ? pp[1].slice(3) : pp[1],
                gp = mg(pp[0]);
              return {
                prefix: gp,
                iconName: Mg(gp, op) || op
              }
            }
            if ("string" === typeof pp && (pp.indexOf("".concat(Qo.cssPrefix, "-")) > -1 || pp.match(Wo))) {
              var Zp = Gg(pp.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Zp.prefix || Xg(),
                iconName: Mg(Zp.prefix, Zp.iconName) || Zp.iconName
              }
            }
            if ("string" === typeof pp) {
              var Tp = Xg();
              return {
                prefix: Tp,
                iconName: Mg(Tp, pp) || pp
              }
            }
          }
        },
        library: fg,
        findIconDefinition: eg,
        toHtml: lg
      },
      pZ = function() {
        var pp = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          op = void 0 === pp ? Fp : pp;
        (Object.keys(Dg.styles).length > 0 || Qo.autoFetchSvg) && sp && Qo.autoReplaceSvg && Ng.dom.i2svg({
          node: op
        })
      };

    function oZ(pp, op) {
      return Object.defineProperty(pp, "abstract", {
        get: op
      }), Object.defineProperty(pp, "html", {
        get: function() {
          return pp.abstract.map((function(pp) {
            return lg(pp)
          }))
        }
      }), Object.defineProperty(pp, "node", {
        get: function() {
          if (sp) {
            var op = Fp.createElement("div");
            return op.innerHTML = pp.html, op.children
          }
        }
      }), pp
    }

    function gZ(pp) {
      var op = pp.icons,
        gp = op.main,
        Zp = op.mask,
        Tp = pp.prefix,
        zp = pp.iconName,
        Op = pp.transform,
        Dp = pp.symbol,
        Bp = pp.maskId,
        Ip = pp.extra,
        lp = pp.watchable,
        bp = void 0 !== lp && lp,
        jp = Zp.found ? Zp : gp,
        qp = jp.width,
        Cp = jp.height,
        ip = [Qo.replacementClass, zp ? "".concat(Qo.cssPrefix, "-").concat(zp) : ""].filter((function(pp) {
          return -1 === Ip.classes.indexOf(pp)
        })).filter((function(pp) {
          return "" !== pp || !!pp
        })).concat(Ip.classes).join(" "),
        Up = {
          children: [],
          attributes: ap(ap({}, Ip.attributes), {}, {
            "data-prefix": Tp,
            "data-icon": zp,
            class: ip,
            role: Ip.attributes.role || "img",
            viewBox: "0 0 ".concat(qp, " ").concat(Cp)
          })
        };
      (function(pp) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(op) {
          return op in pp
        }))
      })(Ip.attributes) || Ip.attributes["aria-hidden"] || (Up.attributes["aria-hidden"] = "true"), bp && (Up.attributes[ro] = "");
      var rp = ap(ap({}, Up), {}, {
          prefix: Tp,
          iconName: zp,
          main: gp,
          mask: Zp,
          maskId: Bp,
          transform: Op,
          symbol: Dp,
          styles: ap({}, Ip.styles)
        }),
        dp = Zp.found && gp.found ? tg("generateAbstractMask", rp) || {
          children: [],
          attributes: {}
        } : tg("generateAbstractIcon", rp) || {
          children: [],
          attributes: {}
        },
        Vp = dp.children,
        vp = dp.attributes;
      return rp.children = Vp, rp.attributes = vp, Dp ? function(pp) {
        var op = pp.prefix,
          gp = pp.iconName,
          Zp = pp.children,
          Tp = pp.attributes,
          zp = pp.symbol,
          Op = !0 === zp ? "".concat(op, "-").concat(Qo.cssPrefix, "-").concat(gp) : zp;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: ap(ap({}, Tp), {}, {
              id: Op
            }),
            children: Zp
          }]
        }]
      }(rp) : function(pp) {
        var op = pp.children,
          gp = pp.main,
          Zp = pp.mask,
          Tp = pp.attributes,
          zp = pp.styles,
          Op = pp.transform;
        if (og(Op) && gp.found && !Zp.found) {
          var Dp = {
            x: gp.width / gp.height / 2,
            y: .5
          };
          Tp.style = pg(ap(ap({}, zp), {}, {
            "transform-origin": "".concat(Dp.x + Op.x / 16, "em ").concat(Dp.y + Op.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Tp,
          children: op
        }]
      }(rp)
    }

    function ZZ(pp) {
      var op = pp.content,
        gp = pp.width,
        Zp = pp.height,
        Tp = pp.transform,
        zp = pp.extra,
        Op = pp.watchable,
        Dp = void 0 !== Op && Op,
        Bp = ap(ap({}, zp.attributes), {}, {
          class: zp.classes.join(" ")
        });
      Dp && (Bp[ro] = "");
      var Ip = ap({}, zp.styles);
      og(Tp) && (Ip.transform = function(pp) {
        var op = pp.transform,
          gp = pp.width,
          Zp = void 0 === gp ? 16 : gp,
          Tp = pp.height,
          zp = void 0 === Tp ? 16 : Tp,
          Op = pp.startCentered,
          Dp = void 0 !== Op && Op,
          ap = "";
        return ap += Dp && Jp ? "translate(".concat(op.x / ho - Zp / 2, "em, ").concat(op.y / ho - zp / 2, "em) ") : Dp ? "translate(calc(-50% + ".concat(op.x / ho, "em), calc(-50% + ").concat(op.y / ho, "em)) ") : "translate(".concat(op.x / ho, "em, ").concat(op.y / ho, "em) "), ap += "scale(".concat(op.size / ho * (op.flipX ? -1 : 1), ", ").concat(op.size / ho * (op.flipY ? -1 : 1), ") "), ap + "rotate(".concat(op.rotate, "deg) ")
      }({
        transform: Tp,
        startCentered: !0,
        width: gp,
        height: Zp
      }), Ip["-webkit-transform"] = Ip.transform);
      var lp = pg(Ip);
      lp.length > 0 && (Bp.style = lp);
      var bp = [];
      return bp.push({
        tag: "span",
        attributes: Bp,
        children: [op]
      }), bp
    }
    var TZ = Dg.styles;

    function zZ(pp) {
      var op = pp[0],
        gp = pp[1],
        Zp = Bp(pp.slice(4), 1)[0];
      return {
        found: !0,
        width: op,
        height: gp,
        icon: Array.isArray(Zp) ? {
          tag: "g",
          attributes: {
            class: "".concat(Qo.cssPrefix, "-").concat(Po.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(Qo.cssPrefix, "-").concat(Po.SECONDARY),
              fill: "currentColor",
              d: Zp[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(Qo.cssPrefix, "-").concat(Po.PRIMARY),
              fill: "currentColor",
              d: Zp[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Zp
          }
        }
      }
    }
    var OZ = {
      found: !1,
      width: 512,
      height: 512
    };

    function DZ(pp, op) {
      var gp = op;
      return "fa" === op && null !== Qo.styleDefault && (op = Xg()), new Promise((function(Zp, Tp) {
        if ("fa" === gp) {
          var zp = ng(pp) || {};
          pp = zp.iconName || pp, op = zp.prefix || op
        }
        if (pp && op && TZ[op] && TZ[op][pp]) return Zp(zZ(TZ[op][pp]));
        ! function(pp, op) {
          yo || Qo.showMissingIcons || !pp || console.error('Icon with name "'.concat(pp, '" and prefix "').concat(op, '" is missing.'))
        }(pp, op), Zp(ap(ap({}, OZ), {}, {
          icon: Qo.showMissingIcons && pp && tg("missingIconAbstract") || {}
        }))
      }))
    }
    var aZ = function() {},
      BZ = Qo.measurePerformance && yp && yp.mark && yp.measure ? yp : {
        mark: aZ,
        measure: aZ
      },
      IZ = 'FA "7.2.0"',
      lZ = function(pp) {
        BZ.mark("".concat(IZ, " ").concat(pp, " ends")), BZ.measure("".concat(IZ, " ").concat(pp), "".concat(IZ, " ").concat(pp, " begins"), "".concat(IZ, " ").concat(pp, " ends"))
      },
      bZ = function(pp) {
        return BZ.mark("".concat(IZ, " ").concat(pp, " begins")),
          function() {
            return lZ(pp)
          }
      },
      jZ = function() {};

    function qZ(pp) {
      return "string" === typeof(pp.getAttribute ? pp.getAttribute(ro) : null)
    }

    function CZ(pp) {
      return Fp.createElementNS("http://www.w3.org/2000/svg", pp)
    }

    function iZ(pp) {
      return Fp.createElement(pp)
    }

    function UZ(pp) {
      var op = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        gp = void 0 === op ? "svg" === pp.tag ? CZ : iZ : op;
      if ("string" === typeof pp) return Fp.createTextNode(pp);
      var Zp = gp(pp.tag);
      return Object.keys(pp.attributes || []).forEach((function(op) {
        Zp.setAttribute(op, pp.attributes[op])
      })), (pp.children || []).forEach((function(pp) {
        Zp.appendChild(UZ(pp, {
          ceFn: gp
        }))
      })), Zp
    }
    var rZ = {
      replace: function(pp) {
        var op = pp[0];
        if (op.parentNode)
          if (pp[1].forEach((function(pp) {
              op.parentNode.insertBefore(UZ(pp), op)
            })), null === op.getAttribute(ro) && Qo.keepOriginalSource) {
            var gp = Fp.createComment(function(pp) {
              var op = " ".concat(pp.outerHTML, " ");
              return "".concat(op, "Font Awesome fontawesome.com ")
            }(op));
            op.parentNode.replaceChild(gp, op)
          } else op.remove()
      },
      nest: function(pp) {
        var op = pp[0],
          gp = pp[1];
        if (~Ko(op).indexOf(Qo.replacementClass)) return rZ.replace(pp);
        var Zp = new RegExp("".concat(Qo.cssPrefix, "-.*"));
        if (delete gp[0].attributes.id, gp[0].attributes.class) {
          var Tp = gp[0].attributes.class.split(" ").reduce((function(pp, op) {
            return op === Qo.replacementClass || op.match(Zp) ? pp.toSvg.push(op) : pp.toNode.push(op), pp
          }), {
            toNode: [],
            toSvg: []
          });
          gp[0].attributes.class = Tp.toSvg.join(" "), 0 === Tp.toNode.length ? op.removeAttribute("class") : op.setAttribute("class", Tp.toNode.join(" "))
        }
        var zp = gp.map((function(pp) {
          return lg(pp)
        })).join("\n");
        op.setAttribute(ro, ""), op.innerHTML = zp
      }
    };

    function dZ(pp) {
      pp()
    }

    function VZ(pp, op) {
      var gp = "function" === typeof op ? op : jZ;
      if (0 === pp.length) gp();
      else {
        var Zp = dZ;
        "async" === Qo.mutateApproach && (Zp = Rp.requestAnimationFrame || dZ), Zp((function() {
          var op = !0 === Qo.autoReplaceSvg ? rZ.replace : rZ[Qo.autoReplaceSvg] || rZ.replace,
            Zp = bZ("mutate");
          pp.map(op), Zp(), gp()
        }))
      }
    }
    var vZ = !1;

    function SZ() {
      vZ = !0
    }

    function RZ() {
      vZ = !1
    }
    var FZ = null;

    function AZ(pp) {
      if (Ap && Qo.observeMutations) {
        var op = pp.treeCallback,
          gp = void 0 === op ? jZ : op,
          Zp = pp.nodeCallback,
          Tp = void 0 === Zp ? jZ : Zp,
          zp = pp.pseudoElementsCallback,
          Op = void 0 === zp ? jZ : zp,
          Dp = pp.observeMutationsRoot,
          ap = void 0 === Dp ? Fp : Dp;
        FZ = new Ap((function(pp) {
          if (!vZ) {
            var op = Xg();
            fo(pp).forEach((function(pp) {
              if ("childList" === pp.type && pp.addedNodes.length > 0 && !qZ(pp.addedNodes[0]) && (Qo.searchPseudoElements && Op(pp.target), gp(pp.target)), "attributes" === pp.type && pp.target.parentNode && Qo.searchPseudoElements && Op([pp.target], !0), "attributes" === pp.type && qZ(pp.target) && ~wo.indexOf(pp.attributeName))
                if ("class" === pp.attributeName && function(pp) {
                    var op = pp.getAttribute ? pp.getAttribute(vo) : null,
                      gp = pp.getAttribute ? pp.getAttribute(So) : null;
                    return op && gp
                  }(pp.target)) {
                  var Zp = Gg(Ko(pp.target)),
                    zp = Zp.prefix,
                    Dp = Zp.iconName;
                  pp.target.setAttribute(vo, zp || op), Dp && pp.target.setAttribute(So, Dp)
                } else(ap = pp.target) && ap.classList && ap.classList.contains && ap.classList.contains(Qo.replacementClass) && Tp(pp.target);
              var ap
            }))
          }
        })), sp && FZ.observe(ap, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function yZ(pp) {
      var op, gp, Zp = pp.getAttribute("data-prefix"),
        Tp = pp.getAttribute("data-icon"),
        zp = void 0 !== pp.innerText ? pp.innerText.trim() : "",
        Op = Gg(Ko(pp));
      return Op.prefix || (Op.prefix = Xg()), Zp && Tp && (Op.prefix = Zp, Op.iconName = Tp), Op.iconName && Op.prefix || (Op.prefix && zp.length > 0 && (Op.iconName = (op = Op.prefix, gp = pp.innerText, (Rg[op] || {})[gp] || kg(Op.prefix, qg(pp.innerText)))), !Op.iconName && Qo.autoFetchSvg && pp.firstChild && pp.firstChild.nodeType === Node.TEXT_NODE && (Op.iconName = pp.firstChild.data)), Op
    }

    function sZ(pp) {
      var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        gp = yZ(pp),
        Zp = gp.iconName,
        Tp = gp.prefix,
        zp = gp.rest,
        Op = function(pp) {
          return fo(pp.attributes).reduce((function(pp, op) {
            return "class" !== pp.name && "style" !== pp.name && (pp[op.name] = op.value), pp
          }), {})
        }(pp),
        Dp = Eg("parseNodeAttributes", {}, pp),
        Bp = op.styleParser ? function(pp) {
          var op = pp.getAttribute("style"),
            gp = [];
          return op && (gp = op.split(";").reduce((function(pp, op) {
            var gp = op.split(":"),
              Zp = gp[0],
              Tp = gp.slice(1);
            return Zp && Tp.length > 0 && (pp[Zp] = Tp.join(":").trim()), pp
          }), {})), gp
        }(pp) : [];
      return ap({
        iconName: Zp,
        prefix: Tp,
        transform: to,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: zp,
          styles: Bp,
          attributes: Op
        }
      }, Dp)
    }
    var JZ = Dg.styles;

    function LZ(pp) {
      var op = "nest" === Qo.autoReplaceSvg ? sZ(pp, {
        styleParser: !1
      }) : sZ(pp);
      return ~op.extra.classes.indexOf(co) ? tg("generateLayersText", pp, op) : tg("generateSvgReplacementMutation", pp, op)
    }

    function kZ(pp) {
      var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!sp) return Promise.resolve();
      var gp = Fp.documentElement.classList,
        Zp = function(pp) {
          return gp.add("".concat(Ro, "-").concat(pp))
        },
        Tp = function(pp) {
          return gp.remove("".concat(Ro, "-").concat(pp))
        },
        zp = Qo.autoFetchSvg ? [].concat(Ip(oo), Ip(bo)) : kp.concat(Object.keys(JZ));
      zp.includes("fa") || zp.push("fa");
      var Op = [".".concat(co, ":not([").concat(ro, "])")].concat(zp.map((function(pp) {
        return ".".concat(pp, ":not([").concat(ro, "])")
      }))).join(", ");
      if (0 === Op.length) return Promise.resolve();
      var Dp = [];
      try {
        Dp = fo(pp.querySelectorAll(Op))
      } catch (lp) {}
      if (!(Dp.length > 0)) return Promise.resolve();
      Zp("pending"), Tp("complete");
      var ap = bZ("onTree"),
        Bp = Dp.reduce((function(pp, op) {
          try {
            var gp = LZ(op);
            gp && pp.push(gp)
          } catch (lp) {
            yo || "MissingIcon" === lp.name && console.error(lp)
          }
          return pp
        }), []);
      return new Promise((function(pp, gp) {
        Promise.all(Bp).then((function(gp) {
          VZ(gp, (function() {
            Zp("active"), Zp("complete"), Tp("pending"), "function" === typeof op && op(), ap(), pp()
          }))
        })).catch((function(pp) {
          ap(), gp(pp)
        }))
      }))
    }

    function MZ(pp) {
      var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      LZ(pp).then((function(pp) {
        pp && VZ([pp], op)
      }))
    }
    var nZ = function(pp) {
        var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gp = op.transform,
          Zp = void 0 === gp ? to : gp,
          Tp = op.symbol,
          zp = void 0 !== Tp && Tp,
          Op = op.mask,
          Dp = void 0 === Op ? null : Op,
          Bp = op.maskId,
          Ip = void 0 === Bp ? null : Bp,
          lp = op.classes,
          bp = void 0 === lp ? [] : lp,
          jp = op.attributes,
          qp = void 0 === jp ? {} : jp,
          Cp = op.styles,
          ip = void 0 === Cp ? {} : Cp;
        if (pp) {
          var Up = pp.prefix,
            rp = pp.iconName,
            dp = pp.icon;
          return oZ(ap({
            type: "icon"
          }, pp), (function() {
            return hg("beforeDOMElementCreation", {
              iconDefinition: pp,
              params: op
            }), gZ({
              icons: {
                main: zZ(dp),
                mask: Dp ? zZ(Dp.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Up,
              iconName: rp,
              transform: ap(ap({}, to), Zp),
              symbol: zp,
              maskId: Ip,
              extra: {
                attributes: qp,
                styles: ip,
                classes: bp
              }
            })
          }))
        }
      },
      XZ = {
        mixout: function() {
          return {
            icon: (pp = nZ, function(op) {
              var gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Zp = (op || {}).icon ? op : eg(op || {}),
                Tp = gp.mask;
              return Tp && (Tp = (Tp || {}).icon ? Tp : eg(Tp || {})), pp(Zp, ap(ap({}, gp), {}, {
                mask: Tp
              }))
            })
          };
          var pp
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(pp) {
              return pp.treeCallback = kZ, pp.nodeCallback = MZ, pp
            }
          }
        },
        provides: function(pp) {
          pp.i2svg = function(pp) {
            var op = pp.node,
              gp = void 0 === op ? Fp : op,
              Zp = pp.callback;
            return kZ(gp, void 0 === Zp ? function() {} : Zp)
          }, pp.generateSvgReplacementMutation = function(pp, op) {
            var gp = op.iconName,
              Zp = op.prefix,
              Tp = op.transform,
              zp = op.symbol,
              Op = op.mask,
              Dp = op.maskId,
              ap = op.extra;
            return new Promise((function(op, Ip) {
              Promise.all([DZ(gp, Zp), Op.iconName ? DZ(Op.iconName, Op.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Op) {
                var Ip = Bp(Op, 2),
                  lp = Ip[0],
                  bp = Ip[1];
                op([pp, gZ({
                  icons: {
                    main: lp,
                    mask: bp
                  },
                  prefix: Zp,
                  iconName: gp,
                  transform: Tp,
                  symbol: zp,
                  maskId: Dp,
                  extra: ap,
                  watchable: !0
                })])
              })).catch(Ip)
            }))
          }, pp.generateAbstractIcon = function(pp) {
            var op, gp = pp.children,
              Zp = pp.attributes,
              Tp = pp.main,
              zp = pp.transform,
              Op = pg(pp.styles);
            return Op.length > 0 && (Zp.style = Op), og(zp) && (op = tg("generateAbstractTransformGrouping", {
              main: Tp,
              transform: zp,
              containerWidth: Tp.width,
              iconWidth: Tp.width
            })), gp.push(op || Tp.icon), {
              children: gp,
              attributes: Zp
            }
          }
        }
      },
      mZ = {
        mixout: function() {
          return {
            layer: function(pp) {
              var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                gp = op.classes,
                Zp = void 0 === gp ? [] : gp;
              return oZ({
                type: "layer"
              }, (function() {
                hg("beforeDOMElementCreation", {
                  assembler: pp,
                  params: op
                });
                var gp = [];
                return pp((function(pp) {
                  Array.isArray(pp) ? pp.map((function(pp) {
                    gp = gp.concat(pp.abstract)
                  })) : gp = gp.concat(pp.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(Qo.cssPrefix, "-layers")].concat(Ip(Zp)).join(" ")
                  },
                  children: gp
                }]
              }))
            }
          }
        }
      },
      WZ = {
        mixout: function() {
          return {
            counter: function(pp) {
              var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                gp = op.title,
                Zp = void 0 === gp ? null : gp,
                Tp = op.classes,
                zp = void 0 === Tp ? [] : Tp,
                Op = op.attributes,
                Dp = void 0 === Op ? {} : Op,
                Bp = op.styles,
                lp = void 0 === Bp ? {} : Bp;
              return oZ({
                type: "counter",
                content: pp
              }, (function() {
                return hg("beforeDOMElementCreation", {
                    content: pp,
                    params: op
                  }),
                  function(pp) {
                    var op = pp.content,
                      gp = pp.extra,
                      Zp = ap(ap({}, gp.attributes), {}, {
                        class: gp.classes.join(" ")
                      }),
                      Tp = pg(gp.styles);
                    Tp.length > 0 && (Zp.style = Tp);
                    var zp = [];
                    return zp.push({
                      tag: "span",
                      attributes: Zp,
                      children: [op]
                    }), zp
                  }({
                    content: pp.toString(),
                    title: Zp,
                    extra: {
                      attributes: Dp,
                      styles: lp,
                      classes: ["".concat(Qo.cssPrefix, "-layers-counter")].concat(Ip(zp))
                    }
                  })
              }))
            }
          }
        }
      },
      cZ = {
        mixout: function() {
          return {
            text: function(pp) {
              var op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                gp = op.transform,
                Zp = void 0 === gp ? to : gp,
                Tp = op.classes,
                zp = void 0 === Tp ? [] : Tp,
                Op = op.attributes,
                Dp = void 0 === Op ? {} : Op,
                Bp = op.styles,
                lp = void 0 === Bp ? {} : Bp;
              return oZ({
                type: "text",
                content: pp
              }, (function() {
                return hg("beforeDOMElementCreation", {
                  content: pp,
                  params: op
                }), ZZ({
                  content: pp,
                  transform: ap(ap({}, to), Zp),
                  extra: {
                    attributes: Dp,
                    styles: lp,
                    classes: ["".concat(Qo.cssPrefix, "-layers-text")].concat(Ip(zp))
                  }
                })
              }))
            }
          }
        },
        provides: function(pp) {
          pp.generateLayersText = function(pp, op) {
            var gp = op.transform,
              Zp = op.extra,
              Tp = null,
              zp = null;
            if (Jp) {
              var Op = parseInt(getComputedStyle(pp).fontSize, 10),
                Dp = pp.getBoundingClientRect();
              Tp = Dp.width / Op, zp = Dp.height / Op
            }
            return Promise.resolve([pp, ZZ({
              content: pp.innerHTML,
              width: Tp,
              height: zp,
              transform: gp,
              extra: Zp,
              watchable: !0
            })])
          }
        }
      },
      GZ = new RegExp('"', "ug"),
      wZ = [1105920, 1112319],
      PZ = ap(ap(ap(ap({}, {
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
      HZ = Object.keys(PZ).reduce((function(pp, op) {
        return pp[op.toLowerCase()] = PZ[op], pp
      }), {}),
      uZ = Object.keys(HZ).reduce((function(pp, op) {
        var gp = HZ[op];
        return pp[op] = gp[900] || Ip(Object.entries(gp))[0][1], pp
      }), {});

    function YZ(pp, op) {
      var gp = "".concat("data-fa-pseudo-element-pending").concat(op.replace(":", "-"));
      return new Promise((function(Zp, Tp) {
        if (null !== pp.getAttribute(gp)) return Zp();
        var zp = fo(pp.children).filter((function(pp) {
            return pp.getAttribute(Vo) === op
          }))[0],
          Op = Rp.getComputedStyle(pp, op),
          Dp = Op.getPropertyValue("font-family"),
          Bp = Dp.match(Go),
          lp = Op.getPropertyValue("font-weight"),
          bp = Op.getPropertyValue("content");
        if (zp && !Bp) return pp.removeChild(zp), Zp();
        if (Bp && "none" !== bp && "" !== bp) {
          var jp = Op.getPropertyValue("content"),
            qp = function(pp, op) {
              var gp = pp.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Zp = parseInt(op),
                Tp = isNaN(Zp) ? "normal" : Zp;
              return (HZ[gp] || {})[Tp] || uZ[gp]
            }(Dp, lp),
            Cp = function(pp) {
              return qg(Ip(pp.replace(GZ, ""))[0] || "")
            }(jp),
            ip = Bp[0].startsWith("FontAwesome"),
            Up = function(pp) {
              var op = pp.getPropertyValue("font-feature-settings").includes("ss01"),
                gp = pp.getPropertyValue("content").replace(GZ, ""),
                Zp = gp.codePointAt(0),
                Tp = Zp >= wZ[0] && Zp <= wZ[1],
                zp = 2 === gp.length && gp[0] === gp[1];
              return Tp || zp || op
            }(Op),
            rp = kg(qp, Cp),
            dp = rp;
          if (ip) {
            var Vp = function(pp) {
              var op = Ag[pp],
                gp = kg("fas", pp);
              return op || (gp ? {
                prefix: "fas",
                iconName: gp
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Cp);
            Vp.iconName && Vp.prefix && (rp = Vp.iconName, qp = Vp.prefix)
          }
          if (!rp || Up || zp && zp.getAttribute(vo) === qp && zp.getAttribute(So) === dp) Zp();
          else {
            pp.setAttribute(gp, dp), zp && pp.removeChild(zp);
            var vp = {
                iconName: null,
                prefix: null,
                transform: to,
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
              Sp = vp.extra;
            Sp.attributes[Vo] = op, DZ(rp, qp).then((function(Tp) {
              var zp = gZ(ap(ap({}, vp), {}, {
                  icons: {
                    main: Tp,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: qp,
                  iconName: dp,
                  extra: Sp,
                  watchable: !0
                })),
                Op = Fp.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === op ? pp.insertBefore(Op, pp.firstChild) : pp.appendChild(Op), Op.outerHTML = zp.map((function(pp) {
                return lg(pp)
              })).join("\n"), pp.removeAttribute(gp), Zp()
            })).catch(Tp)
          }
        } else Zp()
      }))
    }

    function xZ(pp) {
      return Promise.all([YZ(pp, "::before"), YZ(pp, "::after")])
    }

    function QZ(pp) {
      return pp.parentNode !== document.head && !~Fo.indexOf(pp.tagName.toUpperCase()) && !pp.getAttribute(Vo) && (!pp.parentNode || "svg" !== pp.parentNode.tagName)
    }
    var EZ = function(pp) {
        return !!pp && Ao.some((function(op) {
          return pp.includes(op)
        }))
      },
      hZ = function(pp) {
        if (!pp) return [];
        var op = new Set,
          gp = pp.split(/,(?![^()]*\))/).map((function(pp) {
            return pp.trim()
          }));
        gp = gp.flatMap((function(pp) {
          return pp.includes("(") ? pp : pp.split(",").map((function(pp) {
            return pp.trim()
          }))
        }));
        var Zp, Tp = zp(gp);
        try {
          for (Tp.s(); !(Zp = Tp.n()).done;) {
            var Op = Zp.value;
            if (EZ(Op)) {
              var Dp = Ao.reduce((function(pp, op) {
                return pp.replace(op, "")
              }), Op);
              "" !== Dp && "*" !== Dp && op.add(Dp)
            }
          }
        } catch (ap) {
          Tp.e(ap)
        } finally {
          Tp.f()
        }
        return op
      };

    function tZ(pp) {
      if (sp) {
        var op;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) op = pp;
        else if (Qo.searchPseudoElementsFullScan) op = pp.querySelectorAll("*");
        else {
          var gp, Zp = new Set,
            Tp = zp(document.styleSheets);
          try {
            for (Tp.s(); !(gp = Tp.n()).done;) {
              var Op = gp.value;
              try {
                var Dp, ap = zp(Op.cssRules);
                try {
                  for (ap.s(); !(Dp = ap.n()).done;) {
                    var Bp, Ip = Dp.value,
                      lp = zp(hZ(Ip.selectorText));
                    try {
                      for (lp.s(); !(Bp = lp.n()).done;) {
                        var bp = Bp.value;
                        Zp.add(bp)
                      }
                    } catch (qp) {
                      lp.e(qp)
                    } finally {
                      lp.f()
                    }
                  }
                } catch (qp) {
                  ap.e(qp)
                } finally {
                  ap.f()
                }
              } catch (Cp) {
                Qo.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Op.href, " (").concat(Cp.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (qp) {
            Tp.e(qp)
          } finally {
            Tp.f()
          }
          if (!Zp.size) return;
          var jp = Array.from(Zp).join(", ");
          try {
            op = pp.querySelectorAll(jp)
          } catch (ip) {}
        }
        return new Promise((function(pp, gp) {
          var Zp = fo(op).filter(QZ).map(xZ),
            Tp = bZ("searchPseudoElements");
          SZ(), Promise.all(Zp).then((function() {
            Tp(), RZ(), pp()
          })).catch((function() {
            Tp(), RZ(), gp()
          }))
        }))
      }
    }
    var eZ = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(pp) {
              return pp.pseudoElementsCallback = tZ, pp
            }
          }
        },
        provides: function(pp) {
          pp.pseudoElements2svg = function(pp) {
            var op = pp.node,
              gp = void 0 === op ? Fp : op;
            Qo.searchPseudoElements && tZ(gp)
          }
        }
      },
      fZ = !1,
      KZ = function(pp) {
        return pp.toLowerCase().split(" ").reduce((function(pp, op) {
          var gp = op.toLowerCase().split("-"),
            Zp = gp[0],
            Tp = gp.slice(1).join("-");
          if (Zp && "h" === Tp) return pp.flipX = !0, pp;
          if (Zp && "v" === Tp) return pp.flipY = !0, pp;
          if (Tp = parseFloat(Tp), isNaN(Tp)) return pp;
          switch (Zp) {
            case "grow":
              pp.size = pp.size + Tp;
              break;
            case "shrink":
              pp.size = pp.size - Tp;
              break;
            case "left":
              pp.x = pp.x - Tp;
              break;
            case "right":
              pp.x = pp.x + Tp;
              break;
            case "up":
              pp.y = pp.y - Tp;
              break;
            case "down":
              pp.y = pp.y + Tp;
              break;
            case "rotate":
              pp.rotate = pp.rotate + Tp
          }
          return pp
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      NZ = {
        mixout: function() {
          return {
            parse: {
              transform: function(pp) {
                return KZ(pp)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(pp, op) {
              var gp = op.getAttribute("data-fa-transform");
              return gp && (pp.transform = KZ(gp)), pp
            }
          }
        },
        provides: function(pp) {
          pp.generateAbstractTransformGrouping = function(pp) {
            var op = pp.main,
              gp = pp.transform,
              Zp = pp.containerWidth,
              Tp = pp.iconWidth,
              zp = {
                transform: "translate(".concat(Zp / 2, " 256)")
              },
              Op = "translate(".concat(32 * gp.x, ", ").concat(32 * gp.y, ") "),
              Dp = "scale(".concat(gp.size / 16 * (gp.flipX ? -1 : 1), ", ").concat(gp.size / 16 * (gp.flipY ? -1 : 1), ") "),
              Bp = "rotate(".concat(gp.rotate, " 0 0)"),
              Ip = {
                outer: zp,
                inner: {
                  transform: "".concat(Op, " ").concat(Dp, " ").concat(Bp)
                },
                path: {
                  transform: "translate(".concat(Tp / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: ap({}, Ip.outer),
              children: [{
                tag: "g",
                attributes: ap({}, Ip.inner),
                children: [{
                  tag: op.icon.tag,
                  children: op.icon.children,
                  attributes: ap(ap({}, op.icon.attributes), Ip.path)
                }]
              }]
            }
          }
        }
      },
      pT = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function oT(pp) {
      var op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return pp.attributes && (pp.attributes.fill || op) && (pp.attributes.fill = "black"), pp
    }
    var gT = {
        hooks: function() {
          return {
            parseNodeAttributes: function(pp, op) {
              var gp = op.getAttribute("data-fa-mask"),
                Zp = gp ? Gg(gp.split(" ").map((function(pp) {
                  return pp.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Zp.prefix || (Zp.prefix = Xg()), pp.mask = Zp, pp.maskId = op.getAttribute("data-fa-mask-id"), pp
            }
          }
        },
        provides: function(pp) {
          pp.generateAbstractMask = function(pp) {
            var op, gp = pp.children,
              Zp = pp.attributes,
              Tp = pp.main,
              zp = pp.mask,
              Op = pp.maskId,
              Dp = pp.transform,
              Bp = Tp.width,
              Ip = Tp.icon,
              lp = zp.width,
              bp = zp.icon,
              jp = function(pp) {
                var op = pp.transform,
                  gp = pp.containerWidth,
                  Zp = pp.iconWidth,
                  Tp = {
                    transform: "translate(".concat(gp / 2, " 256)")
                  },
                  zp = "translate(".concat(32 * op.x, ", ").concat(32 * op.y, ") "),
                  Op = "scale(".concat(op.size / 16 * (op.flipX ? -1 : 1), ", ").concat(op.size / 16 * (op.flipY ? -1 : 1), ") "),
                  Dp = "rotate(".concat(op.rotate, " 0 0)");
                return {
                  outer: Tp,
                  inner: {
                    transform: "".concat(zp, " ").concat(Op, " ").concat(Dp)
                  },
                  path: {
                    transform: "translate(".concat(Zp / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Dp,
                containerWidth: lp,
                iconWidth: Bp
              }),
              qp = {
                tag: "rect",
                attributes: ap(ap({}, pT), {}, {
                  fill: "white"
                })
              },
              Cp = Ip.children ? {
                children: Ip.children.map(oT)
              } : {},
              ip = {
                tag: "g",
                attributes: ap({}, jp.inner),
                children: [oT(ap({
                  tag: Ip.tag,
                  attributes: ap(ap({}, Ip.attributes), jp.path)
                }, Cp))]
              },
              Up = {
                tag: "g",
                attributes: ap({}, jp.outer),
                children: [ip]
              },
              rp = "mask-".concat(Op || eo()),
              dp = "clip-".concat(Op || eo()),
              Vp = {
                tag: "mask",
                attributes: ap(ap({}, pT), {}, {
                  id: rp,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [qp, Up]
              },
              vp = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: dp
                  },
                  children: (op = bp, "g" === op.tag ? op.children : [op])
                }, Vp]
              };
            return gp.push(vp, {
              tag: "rect",
              attributes: ap({
                fill: "currentColor",
                "clip-path": "url(#".concat(dp, ")"),
                mask: "url(#".concat(rp, ")")
              }, pT)
            }), {
              children: gp,
              attributes: Zp
            }
          }
        }
      },
      ZT = {
        provides: function(pp) {
          var op = !1;
          Rp.matchMedia && (op = Rp.matchMedia("(prefers-reduced-motion: reduce)").matches), pp.missingIconAbstract = function() {
            var pp = [],
              gp = {
                fill: "currentColor"
              },
              Zp = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            pp.push({
              tag: "path",
              attributes: ap(ap({}, gp), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Tp = ap(ap({}, Zp), {}, {
                attributeName: "opacity"
              }),
              zp = {
                tag: "circle",
                attributes: ap(ap({}, gp), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return op || zp.children.push({
              tag: "animate",
              attributes: ap(ap({}, Zp), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: ap(ap({}, Tp), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), pp.push(zp), pp.push({
              tag: "path",
              attributes: ap(ap({}, gp), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: op ? [] : [{
                tag: "animate",
                attributes: ap(ap({}, Tp), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), op || pp.push({
              tag: "path",
              attributes: ap(ap({}, gp), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: ap(ap({}, Tp), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: pp
            }
          }
        }
      };
    ! function(pp, op) {
      var gp = op.mixoutsTo;
      ug = pp, Yg = {}, Object.keys(xg).forEach((function(pp) {
        -1 === Qg.indexOf(pp) && delete xg[pp]
      })), ug.forEach((function(pp) {
        var op = pp.mixout ? pp.mixout() : {};
        if (Object.keys(op).forEach((function(pp) {
            "function" === typeof op[pp] && (gp[pp] = op[pp]), "object" === bp(op[pp]) && Object.keys(op[pp]).forEach((function(Zp) {
              gp[pp] || (gp[pp] = {}), gp[pp][Zp] = op[pp][Zp]
            }))
          })), pp.hooks) {
          var Zp = pp.hooks();
          Object.keys(Zp).forEach((function(pp) {
            Yg[pp] || (Yg[pp] = []), Yg[pp].push(Zp[pp])
          }))
        }
        pp.provides && pp.provides(xg)
      }))
    }([zg, XZ, mZ, WZ, cZ, eZ, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              SZ(), fZ = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            AZ(Eg("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            FZ && FZ.disconnect()
          },
          watch: function(pp) {
            var op = pp.observeMutationsRoot;
            fZ ? RZ() : AZ(Eg("mutationObserverCallbacks", {
              observeMutationsRoot: op
            }))
          }
        }
      }
    }, NZ, gT, ZT, {
      hooks: function() {
        return {
          parseNodeAttributes: function(pp, op) {
            var gp = op.getAttribute("data-fa-symbol"),
              Zp = null !== gp && ("" === gp || gp);
            return pp.symbol = Zp, pp
          }
        }
      }
    }], {
      mixoutsTo: Ng
    });
    var TT = Ng.noAuto,
      zT = Ng.config,
      OT = Ng.library,
      DT = Ng.dom,
      aT = Ng.parse,
      BT = Ng.findIconDefinition,
      IT = Ng.toHtml,
      lT = Ng.icon,
      bT = Ng.layer,
      jT = Ng.text,
      qT = Ng.counter
  },
  9486: pp => {
    pp.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);