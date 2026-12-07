/*! For license information please see c6caxy.fa-renderer.73f8baa6.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  8784: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      FontAwesomeIcon: () => Pb
    });
    var Yb = Qb(8781),
      Vb = Qb(6997),
      Hb = Qb.n(Vb),
      Sb = Qb(73);

    function rb(bb, Lb) {
      (null == Lb || Lb > bb.length) && (Lb = bb.length);
      for (var Qb = 0, Yb = Array(Lb); Qb < Lb; Qb++) Yb[Qb] = bb[Qb];
      return Yb
    }

    function fb(bb, Lb, Qb) {
      return (Lb = function(bb) {
        var Lb = function(bb, Lb) {
          if ("object" != typeof bb || !bb) return bb;
          var Qb = bb[Symbol.toPrimitive];
          if (void 0 !== Qb) {
            var Yb = Qb.call(bb, Lb || "default");
            if ("object" != typeof Yb) return Yb;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lb ? String : Number)(bb)
        }(bb, "string");
        return "symbol" == typeof Lb ? Lb : Lb + ""
      }(Lb)) in bb ? Object.defineProperty(bb, Lb, {
        value: Qb,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : bb[Lb] = Qb, bb
    }

    function mb(bb, Lb) {
      var Qb = Object.keys(bb);
      if (Object.getOwnPropertySymbols) {
        var Yb = Object.getOwnPropertySymbols(bb);
        Lb && (Yb = Yb.filter((function(Lb) {
          return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
        }))), Qb.push.apply(Qb, Yb)
      }
      return Qb
    }

    function Ab(bb) {
      for (var Lb = 1; Lb < arguments.length; Lb++) {
        var Qb = null != arguments[Lb] ? arguments[Lb] : {};
        Lb % 2 ? mb(Object(Qb), !0).forEach((function(Lb) {
          fb(bb, Lb, Qb[Lb])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : mb(Object(Qb)).forEach((function(Lb) {
          Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
        }))
      }
      return bb
    }

    function Fb(bb, Lb) {
      return function(bb) {
        if (Array.isArray(bb)) return bb
      }(bb) || function(bb, Lb) {
        var Qb = null == bb ? null : "undefined" != typeof Symbol && bb[Symbol.iterator] || bb["@@iterator"];
        if (null != Qb) {
          var Yb, Vb, Hb, Sb, rb = [],
            fb = !0,
            mb = !1;
          try {
            if (Hb = (Qb = Qb.call(bb)).next, 0 === Lb) {
              if (Object(Qb) !== Qb) return;
              fb = !1
            } else
              for (; !(fb = (Yb = Hb.call(Qb)).done) && (rb.push(Yb.value), rb.length !== Lb); fb = !0);
          } catch (bb) {
            mb = !0, Vb = bb
          } finally {
            try {
              if (!fb && null != Qb.return && (Sb = Qb.return(), Object(Sb) !== Sb)) return
            } finally {
              if (mb) throw Vb
            }
          }
          return rb
        }
      }(bb, Lb) || Gb(bb, Lb) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wb(bb) {
      return function(bb) {
        if (Array.isArray(bb)) return rb(bb)
      }(bb) || function(bb) {
        if ("undefined" != typeof Symbol && null != bb[Symbol.iterator] || null != bb["@@iterator"]) return Array.from(bb)
      }(bb) || Gb(bb) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xb(bb) {
      return Xb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
        return typeof bb
      } : function(bb) {
        return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
      }, Xb(bb)
    }

    function Gb(bb, Lb) {
      if (bb) {
        if ("string" == typeof bb) return rb(bb, Lb);
        var Qb = {}.toString.call(bb).slice(8, -1);
        return "Object" === Qb && bb.constructor && (Qb = bb.constructor.name), "Map" === Qb || "Set" === Qb ? Array.from(bb) : "Arguments" === Qb || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qb) ? rb(bb, Lb) : void 0
      }
    }
    var Tb;
    try {
      var kb = Qb(8790);
      Tb = kb.version
    } catch (Jb) {
      Tb = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function ib(bb) {
      var Lb = bb.beat,
        Qb = bb.fade,
        Yb = bb.beatFade,
        Vb = bb.bounce,
        Hb = bb.shake,
        Sb = bb.flash,
        rb = bb.spin,
        mb = bb.spinPulse,
        Ab = bb.spinReverse,
        wb = bb.pulse,
        Xb = bb.fixedWidth,
        Gb = bb.inverse,
        kb = bb.border,
        ib = bb.listItem,
        ab = bb.flip,
        lb = bb.size,
        Nb = bb.rotation,
        sb = bb.pull,
        xb = bb.swapOpacity,
        zb = bb.rotateBy,
        Pb = bb.widthAuto,
        gb = function(bb, Lb) {
          for (var Qb = Fb(bb.split("-"), 2), Yb = Qb[0], Vb = Qb[1], Hb = Fb(Lb.split("-"), 2), Sb = Hb[0], rb = Hb[1], fb = Yb.split("."), mb = Sb.split("."), Ab = 0; Ab < Math.max(fb.length, mb.length); Ab++) {
            var wb = fb[Ab] || "0",
              Xb = mb[Ab] || "0",
              Gb = parseInt(wb, 10),
              Tb = parseInt(Xb, 10);
            if (Gb !== Tb) return Gb > Tb
          }
          for (var kb = 0; kb < Math.max(fb.length, mb.length); kb++) {
            var ib = fb[kb] || "0",
              ab = mb[kb] || "0";
            if (ib !== ab && ib.length !== ab.length) return ib.length < ab.length
          }
          return !(Vb && !rb)
        }(Tb, "7.0.0"),
        Jb = fb(fb(fb(fb(fb(fb({
          "fa-beat": Lb,
          "fa-fade": Qb,
          "fa-beat-fade": Yb,
          "fa-bounce": Vb,
          "fa-shake": Hb,
          "fa-flash": Sb,
          "fa-spin": rb,
          "fa-spin-reverse": Ab,
          "fa-spin-pulse": mb,
          "fa-pulse": wb,
          "fa-fw": Xb,
          "fa-inverse": Gb,
          "fa-border": kb,
          "fa-li": ib,
          "fa-flip": !0 === ab,
          "fa-flip-horizontal": "horizontal" === ab || "both" === ab,
          "fa-flip-vertical": "vertical" === ab || "both" === ab
        }, "fa-".concat(lb), "undefined" !== typeof lb && null !== lb), "fa-rotate-".concat(Nb), "undefined" !== typeof Nb && null !== Nb && 0 !== Nb), "fa-pull-".concat(sb), "undefined" !== typeof sb && null !== sb), "fa-swap-opacity", xb), "fa-rotate-by", gb && zb), "fa-width-auto", gb && Pb);
      return Object.keys(Jb).map((function(bb) {
        return Jb[bb] ? bb : null
      })).filter((function(bb) {
        return bb
      }))
    }

    function ab(bb) {
      return Lb = bb, (Lb -= 0) === Lb ? bb : (bb = bb.replace(/[\-_\s]+(.)?/g, (function(bb, Lb) {
        return Lb ? Lb.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + bb.substr(1);
      var Lb
    }
    var lb = ["style"];
    var Nb = !1;
    try {
      Nb = !0
    } catch (Jb) {}

    function sb(bb) {
      return bb && "object" === Xb(bb) && bb.prefix && bb.iconName && bb.icon ? bb : Yb.parse.icon ? Yb.parse.icon(bb) : null === bb ? null : bb && "object" === Xb(bb) && bb.prefix && bb.iconName ? bb : Array.isArray(bb) && 2 === bb.length ? {
        prefix: bb[0],
        iconName: bb[1]
      } : "string" === typeof bb ? {
        prefix: "fas",
        iconName: bb
      } : void 0
    }

    function xb(bb, Lb) {
      return Array.isArray(Lb) && Lb.length > 0 || !Array.isArray(Lb) && Lb ? fb({}, bb, Lb) : {}
    }
    var zb = {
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
      Pb = Sb.forwardRef((function(bb, Lb) {
        var Qb = Ab(Ab({}, zb), bb),
          Vb = Qb.icon,
          Hb = Qb.mask,
          Sb = Qb.symbol,
          rb = Qb.className,
          fb = Qb.title,
          mb = Qb.titleId,
          Fb = Qb.maskId,
          Xb = sb(Vb),
          Gb = xb("classes", [].concat(wb(ib(Qb)), wb((rb || "").split(" ")))),
          Tb = xb("transform", "string" === typeof Qb.transform ? Yb.parse.transform(Qb.transform) : Qb.transform),
          kb = xb("mask", sb(Hb)),
          ab = (0, Yb.icon)(Xb, Ab(Ab(Ab(Ab({}, Gb), Tb), kb), {}, {
            symbol: Sb,
            title: fb,
            titleId: mb,
            maskId: Fb
          }));
        if (!ab) return function() {
          var bb;
          !Nb && console && "function" === typeof console.error && (bb = console).error.apply(bb, arguments)
        }("Could not find icon", Xb), null;
        var lb = ab.abstract,
          Pb = {
            ref: Lb
          };
        return Object.keys(Qb).forEach((function(bb) {
          zb.hasOwnProperty(bb) || (Pb[bb] = Qb[bb])
        })), gb(lb[0], Pb)
      }));
    Pb.displayName = "FontAwesomeIcon", Pb.propTypes = {
      beat: Hb().bool,
      border: Hb().bool,
      beatFade: Hb().bool,
      bounce: Hb().bool,
      className: Hb().string,
      fade: Hb().bool,
      flash: Hb().bool,
      mask: Hb().oneOfType([Hb().object, Hb().array, Hb().string]),
      maskId: Hb().string,
      fixedWidth: Hb().bool,
      inverse: Hb().bool,
      flip: Hb().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Hb().oneOfType([Hb().object, Hb().array, Hb().string]),
      listItem: Hb().bool,
      pull: Hb().oneOf(["right", "left"]),
      pulse: Hb().bool,
      rotation: Hb().oneOf([0, 90, 180, 270]),
      rotateBy: Hb().bool,
      shake: Hb().bool,
      size: Hb().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Hb().bool,
      spinPulse: Hb().bool,
      spinReverse: Hb().bool,
      symbol: Hb().oneOfType([Hb().bool, Hb().string]),
      title: Hb().string,
      titleId: Hb().string,
      transform: Hb().oneOfType([Hb().string, Hb().object]),
      swapOpacity: Hb().bool,
      widthAuto: Hb().bool
    };
    var gb = function bb(Lb, Qb) {
      var Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Qb) return Qb;
      var Vb = (Qb.children || []).map((function(Qb) {
          return bb(Lb, Qb)
        })),
        Hb = Object.keys(Qb.attributes || {}).reduce((function(bb, Lb) {
          var Yb = Qb.attributes[Lb];
          switch (Lb) {
            case "class":
              bb.attrs.className = Yb, delete Qb.attributes.class;
              break;
            case "style":
              bb.attrs.style = Yb.split(";").map((function(bb) {
                return bb.trim()
              })).filter((function(bb) {
                return bb
              })).reduce((function(bb, Lb) {
                var Qb, Yb = Lb.indexOf(":"),
                  Vb = ab(Lb.slice(0, Yb)),
                  Hb = Lb.slice(Yb + 1).trim();
                return Vb.startsWith("webkit") ? bb[(Qb = Vb, Qb.charAt(0).toUpperCase() + Qb.slice(1))] = Hb : bb[Vb] = Hb, bb
              }), {});
              break;
            default:
              0 === Lb.indexOf("aria-") || 0 === Lb.indexOf("data-") ? bb.attrs[Lb.toLowerCase()] = Yb : bb.attrs[ab(Lb)] = Yb
          }
          return bb
        }), {
          attrs: {}
        }),
        Sb = Yb.style,
        rb = void 0 === Sb ? {} : Sb,
        fb = function(bb, Lb) {
          if (null == bb) return {};
          var Qb, Yb, Vb = function(bb, Lb) {
            if (null == bb) return {};
            var Qb = {};
            for (var Yb in bb)
              if ({}.hasOwnProperty.call(bb, Yb)) {
                if (-1 !== Lb.indexOf(Yb)) continue;
                Qb[Yb] = bb[Yb]
              } return Qb
          }(bb, Lb);
          if (Object.getOwnPropertySymbols) {
            var Hb = Object.getOwnPropertySymbols(bb);
            for (Yb = 0; Yb < Hb.length; Yb++) Qb = Hb[Yb], -1 === Lb.indexOf(Qb) && {}.propertyIsEnumerable.call(bb, Qb) && (Vb[Qb] = bb[Qb])
          }
          return Vb
        }(Yb, lb);
      return Hb.attrs.style = Ab(Ab({}, Hb.attrs.style), rb), Lb.apply(void 0, [Qb.tag, Ab(Ab({}, Hb.attrs), fb)].concat(wb(Vb)))
    }.bind(null, Sb.createElement)
  },
  7e3: (bb, Lb, Qb) => {
    var Yb = Qb(7006);

    function Vb() {}

    function Hb() {}
    Hb.resetWarningCache = Vb, bb.exports = function() {
      function bb(bb, Lb, Qb, Vb, Hb, Sb) {
        if (Sb !== Yb) {
          var rb = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw rb.name = "Invariant Violation", rb
        }
      }

      function Lb() {
        return bb
      }
      bb.isRequired = bb;
      var Qb = {
        array: bb,
        bigint: bb,
        bool: bb,
        func: bb,
        number: bb,
        object: bb,
        string: bb,
        symbol: bb,
        any: bb,
        arrayOf: Lb,
        element: bb,
        elementType: bb,
        instanceOf: Lb,
        node: bb,
        objectOf: Lb,
        oneOf: Lb,
        oneOfType: Lb,
        shape: Lb,
        exact: Lb,
        checkPropTypes: Hb,
        resetWarningCache: Vb
      };
      return Qb.PropTypes = Qb, Qb
    }
  },
  6997: (bb, Lb, Qb) => {
    bb.exports = Qb(7e3)()
  },
  7006: bb => {
    bb.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8781: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      (null == Lb || Lb > bb.length) && (Lb = bb.length);
      for (var Qb = 0, Yb = Array(Lb); Qb < Lb; Qb++) Yb[Qb] = bb[Qb];
      return Yb
    }

    function Vb(bb, Lb) {
      for (var Qb = 0; Qb < Lb.length; Qb++) {
        var Yb = Lb[Qb];
        Yb.enumerable = Yb.enumerable || !1, Yb.configurable = !0, "value" in Yb && (Yb.writable = !0), Object.defineProperty(bb, Fb(Yb.key), Yb)
      }
    }

    function Hb(bb, Lb) {
      var Qb = "undefined" != typeof Symbol && bb[Symbol.iterator] || bb["@@iterator"];
      if (!Qb) {
        if (Array.isArray(bb) || (Qb = Xb(bb)) || Lb && bb && "number" == typeof bb.length) {
          Qb && (bb = Qb);
          var Yb = 0,
            Vb = function() {};
          return {
            s: Vb,
            n: function() {
              return Yb >= bb.length ? {
                done: !0
              } : {
                done: !1,
                value: bb[Yb++]
              }
            },
            e: function(bb) {
              throw bb
            },
            f: Vb
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Hb, Sb = !0,
        rb = !1;
      return {
        s: function() {
          Qb = Qb.call(bb)
        },
        n: function() {
          var bb = Qb.next();
          return Sb = bb.done, bb
        },
        e: function(bb) {
          rb = !0, Hb = bb
        },
        f: function() {
          try {
            Sb || null == Qb.return || Qb.return()
          } finally {
            if (rb) throw Hb
          }
        }
      }
    }

    function Sb(bb, Lb, Qb) {
      return (Lb = Fb(Lb)) in bb ? Object.defineProperty(bb, Lb, {
        value: Qb,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : bb[Lb] = Qb, bb
    }

    function rb(bb, Lb) {
      var Qb = Object.keys(bb);
      if (Object.getOwnPropertySymbols) {
        var Yb = Object.getOwnPropertySymbols(bb);
        Lb && (Yb = Yb.filter((function(Lb) {
          return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
        }))), Qb.push.apply(Qb, Yb)
      }
      return Qb
    }

    function fb(bb) {
      for (var Lb = 1; Lb < arguments.length; Lb++) {
        var Qb = null != arguments[Lb] ? arguments[Lb] : {};
        Lb % 2 ? rb(Object(Qb), !0).forEach((function(Lb) {
          Sb(bb, Lb, Qb[Lb])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : rb(Object(Qb)).forEach((function(Lb) {
          Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
        }))
      }
      return bb
    }

    function mb(bb, Lb) {
      return function(bb) {
        if (Array.isArray(bb)) return bb
      }(bb) || function(bb, Lb) {
        var Qb = null == bb ? null : "undefined" != typeof Symbol && bb[Symbol.iterator] || bb["@@iterator"];
        if (null != Qb) {
          var Yb, Vb, Hb, Sb, rb = [],
            fb = !0,
            mb = !1;
          try {
            if (Hb = (Qb = Qb.call(bb)).next, 0 === Lb) {
              if (Object(Qb) !== Qb) return;
              fb = !1
            } else
              for (; !(fb = (Yb = Hb.call(Qb)).done) && (rb.push(Yb.value), rb.length !== Lb); fb = !0);
          } catch (bb) {
            mb = !0, Vb = bb
          } finally {
            try {
              if (!fb && null != Qb.return && (Sb = Qb.return(), Object(Sb) !== Sb)) return
            } finally {
              if (mb) throw Vb
            }
          }
          return rb
        }
      }(bb, Lb) || Xb(bb, Lb) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ab(bb) {
      return function(bb) {
        if (Array.isArray(bb)) return Yb(bb)
      }(bb) || function(bb) {
        if ("undefined" != typeof Symbol && null != bb[Symbol.iterator] || null != bb["@@iterator"]) return Array.from(bb)
      }(bb) || Xb(bb) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Fb(bb) {
      var Lb = function(bb, Lb) {
        if ("object" != typeof bb || !bb) return bb;
        var Qb = bb[Symbol.toPrimitive];
        if (void 0 !== Qb) {
          var Yb = Qb.call(bb, Lb || "default");
          if ("object" != typeof Yb) return Yb;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lb ? String : Number)(bb)
      }(bb, "string");
      return "symbol" == typeof Lb ? Lb : Lb + ""
    }

    function wb(bb) {
      return wb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
        return typeof bb
      } : function(bb) {
        return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
      }, wb(bb)
    }

    function Xb(bb, Lb) {
      if (bb) {
        if ("string" == typeof bb) return Yb(bb, Lb);
        var Qb = {}.toString.call(bb).slice(8, -1);
        return "Object" === Qb && bb.constructor && (Qb = bb.constructor.name), "Map" === Qb || "Set" === Qb ? Array.from(bb) : "Arguments" === Qb || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qb) ? Yb(bb, Lb) : void 0
      }
    }
    Qb.r(Lb), Qb.d(Lb, {
      api: () => nQ,
      config: () => QV,
      counter: () => FV,
      dom: () => VV,
      findIconDefinition: () => SV,
      icon: () => fV,
      layer: () => mV,
      library: () => YV,
      noAuto: () => LV,
      parse: () => HV,
      text: () => AV,
      toHtml: () => rV
    });
    var Gb = function() {},
      Tb = {},
      kb = {},
      ib = null,
      ab = {
        mark: Gb,
        measure: Gb
      };
    try {
      "undefined" !== typeof window && (Tb = window), "undefined" !== typeof document && (kb = document), "undefined" !== typeof MutationObserver && (ib = MutationObserver), "undefined" !== typeof performance && (ab = performance)
    } catch (cb) {}
    var lb, Nb, sb = (Tb.navigator || {}).userAgent,
      xb = void 0 === sb ? "" : sb,
      zb = Tb,
      Pb = kb,
      gb = ib,
      Jb = ab,
      eb = (zb.document, !!Pb.documentElement && !!Pb.head && "function" === typeof Pb.addEventListener && "function" === typeof Pb.createElement),
      Kb = ~xb.indexOf("MSIE") || ~xb.indexOf("Trident/"),
      pb = {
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
      Mb = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      ob = "classic",
      jb = "duotone",
      Ib = "sharp",
      Eb = "sharp-duotone",
      Ob = "chisel",
      Bb = "etch",
      hb = "graphite",
      tb = "jelly",
      Cb = "jelly-duo",
      qb = "jelly-fill",
      ub = "notdog",
      cb = "notdog-duo",
      yb = "slab",
      Wb = "slab-press",
      Db = "thumbprint",
      Ub = "utility",
      Zb = "utility-duo",
      nb = "utility-fill",
      vb = "whiteboard",
      Rb = [ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb, ub, cb, yb, Wb, Db, Ub, Zb, nb, vb],
      db = (Sb(Sb(Sb(Sb(Sb(Sb(Sb(Sb(Sb(Sb(lb = {}, ob, "Classic"), jb, "Duotone"), Ib, "Sharp"), Eb, "Sharp Duotone"), Ob, "Chisel"), Bb, "Etch"), hb, "Graphite"), tb, "Jelly"), Cb, "Jelly Duo"), qb, "Jelly Fill"), Sb(Sb(Sb(Sb(Sb(Sb(Sb(Sb(Sb(lb, ub, "Notdog"), cb, "Notdog Duo"), yb, "Slab"), Wb, "Slab Press"), Db, "Thumbprint"), Ub, "Utility"), Zb, "Utility Duo"), nb, "Utility Fill"), vb, "Whiteboard"), new Map([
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
      bL = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      LL = {
        fak: "kit",
        "fa-kit": "kit"
      },
      QL = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      YL = (Sb(Sb({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      VL = {
        "kit-duotone": "fakd"
      },
      HL = "duotone-group",
      SL = "swap-opacity",
      rL = "primary",
      fL = "secondary",
      mL = (Sb(Sb(Sb(Sb(Sb(Sb(Sb(Sb(Sb(Sb(Nb = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Sb(Sb(Sb(Sb(Sb(Sb(Sb(Sb(Sb(Nb, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Sb(Sb({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      AL = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      FL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      wL = FL.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      XL = [].concat(Ab(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", HL, SL, rL, fL]).concat(FL.map((function(bb) {
        return "".concat(bb, "x")
      }))).concat(wL.map((function(bb) {
        return "w-".concat(bb)
      }))),
      GL = "___FONT_AWESOME___",
      TL = "svg-inline--fa",
      kL = "data-fa-i2svg",
      iL = "data-fa-pseudo-element",
      aL = "data-prefix",
      lL = "data-icon",
      NL = "fontawesome-i2svg",
      sL = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      xL = ["::before", "::after", ":before", ":after"],
      zL = function() {
        try {
          return !0
        } catch (bb) {
          return !1
        }
      }();

    function PL(bb) {
      return new Proxy(bb, {
        get: function(bb, Lb) {
          return Lb in bb ? bb[Lb] : bb[ob]
        }
      })
    }
    var gL = fb({}, pb);
    gL[ob] = fb(fb(fb(fb({}, {
      "fa-duotone": "duotone"
    }), pb[ob]), LL), QL);
    var JL = PL(gL),
      eL = fb({}, {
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
    eL[ob] = fb(fb(fb(fb({}, {
      duotone: "fad"
    }), eL[ob]), YL), VL);
    var KL = PL(eL),
      pL = fb({}, mL);
    pL[ob] = fb(fb({}, pL[ob]), {
      fak: "fa-kit"
    });
    var ML = PL(pL),
      oL = fb({}, {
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
    oL[ob] = fb(fb({}, oL[ob]), {
      "fa-kit": "fak"
    });
    PL(oL);
    var jL = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      IL = "fa-layers-text",
      EL = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      OL = (PL(fb({}, {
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
      BL = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      hL = [].concat(Ab(["kit"]), Ab(XL)),
      tL = zb.FontAwesomeConfig || {};
    if (Pb && "function" === typeof Pb.querySelector) {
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
      ].forEach((function(bb) {
        var Lb = mb(bb, 2),
          Qb = Lb[0],
          Yb = Lb[1],
          Vb = function(bb) {
            return "" === bb || "false" !== bb && ("true" === bb || bb)
          }(function(bb) {
            var Lb = Pb.querySelector("script[" + bb + "]");
            if (Lb) return Lb.getAttribute(bb)
          }(Qb));
        void 0 !== Vb && null !== Vb && (tL[Yb] = Vb)
      }))
    }
    var CL = {
      styleDefault: "solid",
      familyDefault: ob,
      cssPrefix: "fa",
      replacementClass: TL,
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
    tL.familyPrefix && (tL.cssPrefix = tL.familyPrefix);
    var qL = fb(fb({}, CL), tL);
    qL.autoReplaceSvg || (qL.observeMutations = !1);
    var uL = {};
    Object.keys(CL).forEach((function(bb) {
      Object.defineProperty(uL, bb, {
        enumerable: !0,
        set: function(Lb) {
          qL[bb] = Lb, cL.forEach((function(bb) {
            return bb(uL)
          }))
        },
        get: function() {
          return qL[bb]
        }
      })
    })), Object.defineProperty(uL, "familyPrefix", {
      enumerable: !0,
      set: function(bb) {
        qL.cssPrefix = bb, cL.forEach((function(bb) {
          return bb(uL)
        }))
      },
      get: function() {
        return qL.cssPrefix
      }
    }), zb.FontAwesomeConfig = uL;
    var cL = [];
    var yL = 16,
      WL = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function DL() {
      for (var bb = 12, Lb = ""; bb-- > 0;) Lb += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Lb
    }

    function UL(bb) {
      for (var Lb = [], Qb = (bb || []).length >>> 0; Qb--;) Lb[Qb] = bb[Qb];
      return Lb
    }

    function ZL(bb) {
      return bb.classList ? UL(bb.classList) : (bb.getAttribute("class") || "").split(" ").filter((function(bb) {
        return bb
      }))
    }

    function nL(bb) {
      return "".concat(bb).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function vL(bb) {
      return Object.keys(bb || {}).reduce((function(Lb, Qb) {
        return Lb + "".concat(Qb, ": ").concat(bb[Qb].trim(), ";")
      }), "")
    }

    function RL(bb) {
      return bb.size !== WL.size || bb.x !== WL.x || bb.y !== WL.y || bb.rotate !== WL.rotate || bb.flipX || bb.flipY
    }

    function dL() {
      var bb = "fa",
        Lb = TL,
        Qb = uL.cssPrefix,
        Yb = uL.replacementClass,
        Vb = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Qb !== bb || Yb !== Lb) {
        var Hb = new RegExp("\\.".concat(bb, "\\-"), "g"),
          Sb = new RegExp("\\--".concat(bb, "\\-"), "g"),
          rb = new RegExp("\\.".concat(Lb), "g");
        Vb = Vb.replace(Hb, ".".concat(Qb, "-")).replace(Sb, "--".concat(Qb, "-")).replace(rb, ".".concat(Yb))
      }
      return Vb
    }
    var bQ = !1;

    function LQ() {
      uL.autoAddCss && !bQ && (! function(bb) {
        if (bb && eb) {
          var Lb = Pb.createElement("style");
          Lb.setAttribute("type", "text/css"), Lb.innerHTML = bb;
          for (var Qb = Pb.head.childNodes, Yb = null, Vb = Qb.length - 1; Vb > -1; Vb--) {
            var Hb = Qb[Vb],
              Sb = (Hb.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Sb) > -1 && (Yb = Hb)
          }
          Pb.head.insertBefore(Lb, Yb)
        }
      }(dL()), bQ = !0)
    }
    var QQ = {
        mixout: function() {
          return {
            dom: {
              css: dL,
              insertCss: LQ
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              LQ()
            },
            beforeI2svg: function() {
              LQ()
            }
          }
        }
      },
      YQ = zb || {};
    YQ[GL] || (YQ[GL] = {}), YQ[GL].styles || (YQ[GL].styles = {}), YQ[GL].hooks || (YQ[GL].hooks = {}), YQ[GL].shims || (YQ[GL].shims = []);
    var VQ = YQ[GL],
      HQ = [],
      SQ = function() {
        Pb.removeEventListener("DOMContentLoaded", SQ), rQ = 1, HQ.map((function(bb) {
          return bb()
        }))
      },
      rQ = !1;

    function fQ(bb) {
      var Lb = bb.tag,
        Qb = bb.attributes,
        Yb = void 0 === Qb ? {} : Qb,
        Vb = bb.children,
        Hb = void 0 === Vb ? [] : Vb;
      return "string" === typeof bb ? nL(bb) : "<".concat(Lb, " ").concat(function(bb) {
        return Object.keys(bb || {}).reduce((function(Lb, Qb) {
          return Lb + "".concat(Qb, '="').concat(nL(bb[Qb]), '" ')
        }), "").trim()
      }(Yb), ">").concat(Hb.map(fQ).join(""), "</").concat(Lb, ">")
    }

    function mQ(bb, Lb, Qb) {
      if (bb && bb[Lb] && bb[Lb][Qb]) return {
        prefix: Lb,
        iconName: Qb,
        icon: bb[Lb][Qb]
      }
    }
    eb && ((rQ = (Pb.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Pb.readyState)) || Pb.addEventListener("DOMContentLoaded", SQ));
    var AQ = function(bb, Lb, Qb, Yb) {
      var Vb, Hb, Sb, rb = Object.keys(bb),
        fb = rb.length,
        mb = void 0 !== Yb ? function(bb, Lb) {
          return function(Qb, Yb, Vb, Hb) {
            return bb.call(Lb, Qb, Yb, Vb, Hb)
          }
        }(Lb, Yb) : Lb;
      for (void 0 === Qb ? (Vb = 1, Sb = bb[rb[0]]) : (Vb = 0, Sb = Qb); Vb < fb; Vb++) Sb = mb(Sb, bb[Hb = rb[Vb]], Hb, bb);
      return Sb
    };

    function FQ(bb) {
      return 1 !== Ab(bb).length ? null : bb.codePointAt(0).toString(16)
    }

    function wQ(bb) {
      return Object.keys(bb).reduce((function(Lb, Qb) {
        var Yb = bb[Qb];
        return !!Yb.icon ? Lb[Yb.iconName] = Yb.icon : Lb[Qb] = Yb, Lb
      }), {})
    }

    function XQ(bb, Lb) {
      var Qb = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Yb = void 0 !== Qb && Qb,
        Vb = wQ(Lb);
      "function" !== typeof VQ.hooks.addPack || Yb ? VQ.styles[bb] = fb(fb({}, VQ.styles[bb] || {}), Vb) : VQ.hooks.addPack(bb, wQ(Lb)), "fas" === bb && XQ("fa", Lb)
    }
    var GQ = VQ.styles,
      TQ = VQ.shims,
      kQ = Object.keys(ML),
      iQ = kQ.reduce((function(bb, Lb) {
        return bb[Lb] = Object.keys(ML[Lb]), bb
      }), {}),
      aQ = null,
      lQ = {},
      NQ = {},
      sQ = {},
      xQ = {},
      zQ = {};

    function PQ(bb, Lb) {
      var Qb, Yb = Lb.split("-"),
        Vb = Yb[0],
        Hb = Yb.slice(1).join("-");
      return Vb !== bb || "" === Hb || (Qb = Hb, ~hL.indexOf(Qb)) ? null : Hb
    }
    var gQ, JQ = function() {
      var bb = function(bb) {
        return AQ(GQ, (function(Lb, Qb, Yb) {
          return Lb[Yb] = AQ(Qb, bb, {}), Lb
        }), {})
      };
      lQ = bb((function(bb, Lb, Qb) {
        (Lb[3] && (bb[Lb[3]] = Qb), Lb[2]) && Lb[2].filter((function(bb) {
          return "number" === typeof bb
        })).forEach((function(Lb) {
          bb[Lb.toString(16)] = Qb
        }));
        return bb
      })), NQ = bb((function(bb, Lb, Qb) {
        (bb[Qb] = Qb, Lb[2]) && Lb[2].filter((function(bb) {
          return "string" === typeof bb
        })).forEach((function(Lb) {
          bb[Lb] = Qb
        }));
        return bb
      })), zQ = bb((function(bb, Lb, Qb) {
        var Yb = Lb[2];
        return bb[Qb] = Qb, Yb.forEach((function(Lb) {
          bb[Lb] = Qb
        })), bb
      }));
      var Lb = "far" in GQ || uL.autoFetchSvg,
        Qb = AQ(TQ, (function(bb, Qb) {
          var Yb = Qb[0],
            Vb = Qb[1],
            Hb = Qb[2];
          return "far" !== Vb || Lb || (Vb = "fas"), "string" === typeof Yb && (bb.names[Yb] = {
            prefix: Vb,
            iconName: Hb
          }), "number" === typeof Yb && (bb.unicodes[Yb.toString(16)] = {
            prefix: Vb,
            iconName: Hb
          }), bb
        }), {
          names: {},
          unicodes: {}
        });
      sQ = Qb.names, xQ = Qb.unicodes, aQ = oQ(uL.styleDefault, {
        family: uL.familyDefault
      })
    };

    function eQ(bb, Lb) {
      return (lQ[bb] || {})[Lb]
    }

    function KQ(bb, Lb) {
      return (zQ[bb] || {})[Lb]
    }

    function pQ(bb) {
      return sQ[bb] || {
        prefix: null,
        iconName: null
      }
    }

    function MQ() {
      return aQ
    }
    gQ = function(bb) {
      aQ = oQ(bb.styleDefault, {
        family: uL.familyDefault
      })
    }, cL.push(gQ), JQ();

    function oQ(bb) {
      var Lb = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Qb = void 0 === Lb ? ob : Lb,
        Yb = JL[Qb][bb];
      if (Qb === jb && !bb) return "fad";
      var Vb = KL[Qb][bb] || KL[Qb][Yb],
        Hb = bb in VQ.styles ? bb : null;
      return Vb || Hb || null
    }

    function jQ(bb) {
      return bb.sort().filter((function(bb, Lb, Qb) {
        return Qb.indexOf(bb) === Lb
      }))
    }
    var IQ = AL.concat(bL);

    function EQ(bb) {
      var Lb = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Qb = void 0 !== Lb && Lb,
        Yb = null,
        Vb = jQ(bb.filter((function(bb) {
          return IQ.includes(bb)
        }))),
        Hb = jQ(bb.filter((function(bb) {
          return !IQ.includes(bb)
        }))),
        Sb = mb(Vb.filter((function(bb) {
          return Yb = bb, !Mb.includes(bb)
        })), 1)[0],
        rb = void 0 === Sb ? null : Sb,
        Ab = function(bb) {
          var Lb = ob,
            Qb = kQ.reduce((function(bb, Lb) {
              return bb[Lb] = "".concat(uL.cssPrefix, "-").concat(Lb), bb
            }), {});
          return Rb.forEach((function(Yb) {
            (bb.includes(Qb[Yb]) || bb.some((function(bb) {
              return iQ[Yb].includes(bb)
            }))) && (Lb = Yb)
          })), Lb
        }(Vb),
        Fb = fb(fb({}, function(bb) {
          var Lb = [],
            Qb = null;
          return bb.forEach((function(bb) {
            var Yb = PQ(uL.cssPrefix, bb);
            Yb ? Qb = Yb : bb && Lb.push(bb)
          })), {
            iconName: Qb,
            rest: Lb
          }
        }(Hb)), {}, {
          prefix: oQ(rb, {
            family: Ab
          })
        });
      return fb(fb(fb({}, Fb), function(bb) {
        var Lb = bb.values,
          Qb = bb.family,
          Yb = bb.canonical,
          Vb = bb.givenPrefix,
          Hb = void 0 === Vb ? "" : Vb,
          Sb = bb.styles,
          rb = void 0 === Sb ? {} : Sb,
          fb = bb.config,
          mb = void 0 === fb ? {} : fb,
          Ab = Qb === jb,
          Fb = Lb.includes("fa-duotone") || Lb.includes("fad"),
          wb = "duotone" === mb.familyDefault,
          Xb = "fad" === Yb.prefix || "fa-duotone" === Yb.prefix;
        !Ab && (Fb || wb || Xb) && (Yb.prefix = "fad");
        (Lb.includes("fa-brands") || Lb.includes("fab")) && (Yb.prefix = "fab");
        if (!Yb.prefix && OQ.includes(Qb)) {
          if (Object.keys(rb).find((function(bb) {
              return BQ.includes(bb)
            })) || mb.autoFetchSvg) {
            var Gb = db.get(Qb).defaultShortPrefixId;
            Yb.prefix = Gb, Yb.iconName = KQ(Yb.prefix, Yb.iconName) || Yb.iconName
          }
        }
        "fa" !== Yb.prefix && "fa" !== Hb || (Yb.prefix = MQ() || "fas");
        return Yb
      }({
        values: bb,
        family: Ab,
        styles: GQ,
        config: uL,
        canonical: Fb,
        givenPrefix: Yb
      })), function(bb, Lb, Qb) {
        var Yb = Qb.prefix,
          Vb = Qb.iconName;
        if (bb || !Yb || !Vb) return {
          prefix: Yb,
          iconName: Vb
        };
        var Hb = "fa" === Lb ? pQ(Vb) : {},
          Sb = KQ(Yb, Vb);
        Vb = Hb.iconName || Sb || Vb, "far" !== (Yb = Hb.prefix || Yb) || GQ.far || !GQ.fas || uL.autoFetchSvg || (Yb = "fas");
        return {
          prefix: Yb,
          iconName: Vb
        }
      }(Qb, Yb, Fb))
    }
    var OQ = Rb.filter((function(bb) {
        return bb !== ob || bb !== jb
      })),
      BQ = Object.keys(mL).filter((function(bb) {
        return bb !== ob
      })).map((function(bb) {
        return Object.keys(mL[bb])
      })).flat();
    var hQ = function() {
        return function(bb, Lb, Qb) {
          return Lb && Vb(bb.prototype, Lb), Qb && Vb(bb, Qb), Object.defineProperty(bb, "prototype", {
            writable: !1
          }), bb
        }((function bb() {
          ! function(bb, Lb) {
            if (!(bb instanceof Lb)) throw new TypeError("Cannot call a class as a function")
          }(this, bb), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var bb = this, Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
            var Vb = Qb.reduce(this._pullDefinitions, {});
            Object.keys(Vb).forEach((function(Lb) {
              bb.definitions[Lb] = fb(fb({}, bb.definitions[Lb] || {}), Vb[Lb]), XQ(Lb, Vb[Lb]);
              var Qb = ML[ob][Lb];
              Qb && XQ(Qb, Vb[Lb]), JQ()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(bb, Lb) {
            var Qb = Lb.prefix && Lb.iconName && Lb.icon ? {
              0: Lb
            } : Lb;
            return Object.keys(Qb).map((function(Lb) {
              var Yb = Qb[Lb],
                Vb = Yb.prefix,
                Hb = Yb.iconName,
                Sb = Yb.icon,
                rb = Sb[2];
              bb[Vb] || (bb[Vb] = {}), rb.length > 0 && rb.forEach((function(Lb) {
                "string" === typeof Lb && (bb[Vb][Lb] = Sb)
              })), bb[Vb][Hb] = Sb
            })), bb
          }
        }])
      }(),
      tQ = [],
      CQ = {},
      qQ = {},
      uQ = Object.keys(qQ);

    function cQ(bb, Lb) {
      for (var Qb = arguments.length, Yb = new Array(Qb > 2 ? Qb - 2 : 0), Vb = 2; Vb < Qb; Vb++) Yb[Vb - 2] = arguments[Vb];
      return (CQ[bb] || []).forEach((function(bb) {
        Lb = bb.apply(null, [Lb].concat(Yb))
      })), Lb
    }

    function yQ(bb) {
      for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
      (CQ[bb] || []).forEach((function(bb) {
        bb.apply(null, Qb)
      }))
    }

    function WQ() {
      var bb = arguments[0],
        Lb = Array.prototype.slice.call(arguments, 1);
      return qQ[bb] ? qQ[bb].apply(null, Lb) : void 0
    }

    function DQ(bb) {
      "fa" === bb.prefix && (bb.prefix = "fas");
      var Lb = bb.iconName,
        Qb = bb.prefix || MQ();
      if (Lb) return Lb = KQ(Qb, Lb) || Lb, mQ(UQ.definitions, Qb, Lb) || mQ(VQ.styles, Qb, Lb)
    }
    var UQ = new hQ,
      ZQ = {
        i2svg: function() {
          var bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return eb ? (yQ("beforeI2svg", bb), WQ("pseudoElements2svg", bb), WQ("i2svg", bb)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var bb, Lb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qb = Lb.autoReplaceSvgRoot;
          !1 === uL.autoReplaceSvg && (uL.autoReplaceSvg = !0), uL.observeMutations = !0, bb = function() {
            vQ({
              autoReplaceSvgRoot: Qb
            }), yQ("watch", Lb)
          }, eb && (rQ ? setTimeout(bb, 0) : HQ.push(bb))
        }
      },
      nQ = {
        noAuto: function() {
          uL.autoReplaceSvg = !1, uL.observeMutations = !1, yQ("noAuto")
        },
        config: uL,
        dom: ZQ,
        parse: {
          icon: function(bb) {
            if (null === bb) return null;
            if ("object" === wb(bb) && bb.prefix && bb.iconName) return {
              prefix: bb.prefix,
              iconName: KQ(bb.prefix, bb.iconName) || bb.iconName
            };
            if (Array.isArray(bb) && 2 === bb.length) {
              var Lb = 0 === bb[1].indexOf("fa-") ? bb[1].slice(3) : bb[1],
                Qb = oQ(bb[0]);
              return {
                prefix: Qb,
                iconName: KQ(Qb, Lb) || Lb
              }
            }
            if ("string" === typeof bb && (bb.indexOf("".concat(uL.cssPrefix, "-")) > -1 || bb.match(jL))) {
              var Yb = EQ(bb.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Yb.prefix || MQ(),
                iconName: KQ(Yb.prefix, Yb.iconName) || Yb.iconName
              }
            }
            if ("string" === typeof bb) {
              var Vb = MQ();
              return {
                prefix: Vb,
                iconName: KQ(Vb, bb) || bb
              }
            }
          }
        },
        library: UQ,
        findIconDefinition: DQ,
        toHtml: fQ
      },
      vQ = function() {
        var bb = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Lb = void 0 === bb ? Pb : bb;
        (Object.keys(VQ.styles).length > 0 || uL.autoFetchSvg) && eb && uL.autoReplaceSvg && nQ.dom.i2svg({
          node: Lb
        })
      };

    function RQ(bb, Lb) {
      return Object.defineProperty(bb, "abstract", {
        get: Lb
      }), Object.defineProperty(bb, "html", {
        get: function() {
          return bb.abstract.map((function(bb) {
            return fQ(bb)
          }))
        }
      }), Object.defineProperty(bb, "node", {
        get: function() {
          if (eb) {
            var Lb = Pb.createElement("div");
            return Lb.innerHTML = bb.html, Lb.children
          }
        }
      }), bb
    }

    function dQ(bb) {
      var Lb = bb.icons,
        Qb = Lb.main,
        Yb = Lb.mask,
        Vb = bb.prefix,
        Hb = bb.iconName,
        Sb = bb.transform,
        rb = bb.symbol,
        mb = bb.maskId,
        Ab = bb.extra,
        Fb = bb.watchable,
        wb = void 0 !== Fb && Fb,
        Xb = Yb.found ? Yb : Qb,
        Gb = Xb.width,
        Tb = Xb.height,
        kb = [uL.replacementClass, Hb ? "".concat(uL.cssPrefix, "-").concat(Hb) : ""].filter((function(bb) {
          return -1 === Ab.classes.indexOf(bb)
        })).filter((function(bb) {
          return "" !== bb || !!bb
        })).concat(Ab.classes).join(" "),
        ib = {
          children: [],
          attributes: fb(fb({}, Ab.attributes), {}, {
            "data-prefix": Vb,
            "data-icon": Hb,
            class: kb,
            role: Ab.attributes.role || "img",
            viewBox: "0 0 ".concat(Gb, " ").concat(Tb)
          })
        };
      (function(bb) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Lb) {
          return Lb in bb
        }))
      })(Ab.attributes) || Ab.attributes["aria-hidden"] || (ib.attributes["aria-hidden"] = "true"), wb && (ib.attributes[kL] = "");
      var ab = fb(fb({}, ib), {}, {
          prefix: Vb,
          iconName: Hb,
          main: Qb,
          mask: Yb,
          maskId: mb,
          transform: Sb,
          symbol: rb,
          styles: fb({}, Ab.styles)
        }),
        lb = Yb.found && Qb.found ? WQ("generateAbstractMask", ab) || {
          children: [],
          attributes: {}
        } : WQ("generateAbstractIcon", ab) || {
          children: [],
          attributes: {}
        },
        Nb = lb.children,
        sb = lb.attributes;
      return ab.children = Nb, ab.attributes = sb, rb ? function(bb) {
        var Lb = bb.prefix,
          Qb = bb.iconName,
          Yb = bb.children,
          Vb = bb.attributes,
          Hb = bb.symbol,
          Sb = !0 === Hb ? "".concat(Lb, "-").concat(uL.cssPrefix, "-").concat(Qb) : Hb;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: fb(fb({}, Vb), {}, {
              id: Sb
            }),
            children: Yb
          }]
        }]
      }(ab) : function(bb) {
        var Lb = bb.children,
          Qb = bb.main,
          Yb = bb.mask,
          Vb = bb.attributes,
          Hb = bb.styles,
          Sb = bb.transform;
        if (RL(Sb) && Qb.found && !Yb.found) {
          var rb = {
            x: Qb.width / Qb.height / 2,
            y: .5
          };
          Vb.style = vL(fb(fb({}, Hb), {}, {
            "transform-origin": "".concat(rb.x + Sb.x / 16, "em ").concat(rb.y + Sb.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Vb,
          children: Lb
        }]
      }(ab)
    }

    function bY(bb) {
      var Lb = bb.content,
        Qb = bb.width,
        Yb = bb.height,
        Vb = bb.transform,
        Hb = bb.extra,
        Sb = bb.watchable,
        rb = void 0 !== Sb && Sb,
        mb = fb(fb({}, Hb.attributes), {}, {
          class: Hb.classes.join(" ")
        });
      rb && (mb[kL] = "");
      var Ab = fb({}, Hb.styles);
      RL(Vb) && (Ab.transform = function(bb) {
        var Lb = bb.transform,
          Qb = bb.width,
          Yb = void 0 === Qb ? 16 : Qb,
          Vb = bb.height,
          Hb = void 0 === Vb ? 16 : Vb,
          Sb = bb.startCentered,
          rb = void 0 !== Sb && Sb,
          fb = "";
        return fb += rb && Kb ? "translate(".concat(Lb.x / yL - Yb / 2, "em, ").concat(Lb.y / yL - Hb / 2, "em) ") : rb ? "translate(calc(-50% + ".concat(Lb.x / yL, "em), calc(-50% + ").concat(Lb.y / yL, "em)) ") : "translate(".concat(Lb.x / yL, "em, ").concat(Lb.y / yL, "em) "), fb += "scale(".concat(Lb.size / yL * (Lb.flipX ? -1 : 1), ", ").concat(Lb.size / yL * (Lb.flipY ? -1 : 1), ") "), fb + "rotate(".concat(Lb.rotate, "deg) ")
      }({
        transform: Vb,
        startCentered: !0,
        width: Qb,
        height: Yb
      }), Ab["-webkit-transform"] = Ab.transform);
      var Fb = vL(Ab);
      Fb.length > 0 && (mb.style = Fb);
      var wb = [];
      return wb.push({
        tag: "span",
        attributes: mb,
        children: [Lb]
      }), wb
    }
    var LY = VQ.styles;

    function QY(bb) {
      var Lb = bb[0],
        Qb = bb[1],
        Yb = mb(bb.slice(4), 1)[0];
      return {
        found: !0,
        width: Lb,
        height: Qb,
        icon: Array.isArray(Yb) ? {
          tag: "g",
          attributes: {
            class: "".concat(uL.cssPrefix, "-").concat(BL.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(uL.cssPrefix, "-").concat(BL.SECONDARY),
              fill: "currentColor",
              d: Yb[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(uL.cssPrefix, "-").concat(BL.PRIMARY),
              fill: "currentColor",
              d: Yb[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Yb
          }
        }
      }
    }
    var YY = {
      found: !1,
      width: 512,
      height: 512
    };

    function VY(bb, Lb) {
      var Qb = Lb;
      return "fa" === Lb && null !== uL.styleDefault && (Lb = MQ()), new Promise((function(Yb, Vb) {
        if ("fa" === Qb) {
          var Hb = pQ(bb) || {};
          bb = Hb.iconName || bb, Lb = Hb.prefix || Lb
        }
        if (bb && Lb && LY[Lb] && LY[Lb][bb]) return Yb(QY(LY[Lb][bb]));
        ! function(bb, Lb) {
          zL || uL.showMissingIcons || !bb || console.error('Icon with name "'.concat(bb, '" and prefix "').concat(Lb, '" is missing.'))
        }(bb, Lb), Yb(fb(fb({}, YY), {}, {
          icon: uL.showMissingIcons && bb && WQ("missingIconAbstract") || {}
        }))
      }))
    }
    var HY = function() {},
      SY = uL.measurePerformance && Jb && Jb.mark && Jb.measure ? Jb : {
        mark: HY,
        measure: HY
      },
      rY = 'FA "7.2.0"',
      fY = function(bb) {
        SY.mark("".concat(rY, " ").concat(bb, " ends")), SY.measure("".concat(rY, " ").concat(bb), "".concat(rY, " ").concat(bb, " begins"), "".concat(rY, " ").concat(bb, " ends"))
      },
      mY = function(bb) {
        return SY.mark("".concat(rY, " ").concat(bb, " begins")),
          function() {
            return fY(bb)
          }
      },
      AY = function() {};

    function FY(bb) {
      return "string" === typeof(bb.getAttribute ? bb.getAttribute(kL) : null)
    }

    function wY(bb) {
      return Pb.createElementNS("http://www.w3.org/2000/svg", bb)
    }

    function XY(bb) {
      return Pb.createElement(bb)
    }

    function GY(bb) {
      var Lb = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Qb = void 0 === Lb ? "svg" === bb.tag ? wY : XY : Lb;
      if ("string" === typeof bb) return Pb.createTextNode(bb);
      var Yb = Qb(bb.tag);
      return Object.keys(bb.attributes || []).forEach((function(Lb) {
        Yb.setAttribute(Lb, bb.attributes[Lb])
      })), (bb.children || []).forEach((function(bb) {
        Yb.appendChild(GY(bb, {
          ceFn: Qb
        }))
      })), Yb
    }
    var TY = {
      replace: function(bb) {
        var Lb = bb[0];
        if (Lb.parentNode)
          if (bb[1].forEach((function(bb) {
              Lb.parentNode.insertBefore(GY(bb), Lb)
            })), null === Lb.getAttribute(kL) && uL.keepOriginalSource) {
            var Qb = Pb.createComment(function(bb) {
              var Lb = " ".concat(bb.outerHTML, " ");
              return "".concat(Lb, "Font Awesome fontawesome.com ")
            }(Lb));
            Lb.parentNode.replaceChild(Qb, Lb)
          } else Lb.remove()
      },
      nest: function(bb) {
        var Lb = bb[0],
          Qb = bb[1];
        if (~ZL(Lb).indexOf(uL.replacementClass)) return TY.replace(bb);
        var Yb = new RegExp("".concat(uL.cssPrefix, "-.*"));
        if (delete Qb[0].attributes.id, Qb[0].attributes.class) {
          var Vb = Qb[0].attributes.class.split(" ").reduce((function(bb, Lb) {
            return Lb === uL.replacementClass || Lb.match(Yb) ? bb.toSvg.push(Lb) : bb.toNode.push(Lb), bb
          }), {
            toNode: [],
            toSvg: []
          });
          Qb[0].attributes.class = Vb.toSvg.join(" "), 0 === Vb.toNode.length ? Lb.removeAttribute("class") : Lb.setAttribute("class", Vb.toNode.join(" "))
        }
        var Hb = Qb.map((function(bb) {
          return fQ(bb)
        })).join("\n");
        Lb.setAttribute(kL, ""), Lb.innerHTML = Hb
      }
    };

    function kY(bb) {
      bb()
    }

    function iY(bb, Lb) {
      var Qb = "function" === typeof Lb ? Lb : AY;
      if (0 === bb.length) Qb();
      else {
        var Yb = kY;
        "async" === uL.mutateApproach && (Yb = zb.requestAnimationFrame || kY), Yb((function() {
          var Lb = !0 === uL.autoReplaceSvg ? TY.replace : TY[uL.autoReplaceSvg] || TY.replace,
            Yb = mY("mutate");
          bb.map(Lb), Yb(), Qb()
        }))
      }
    }
    var aY = !1;

    function lY() {
      aY = !0
    }

    function NY() {
      aY = !1
    }
    var sY = null;

    function xY(bb) {
      if (gb && uL.observeMutations) {
        var Lb = bb.treeCallback,
          Qb = void 0 === Lb ? AY : Lb,
          Yb = bb.nodeCallback,
          Vb = void 0 === Yb ? AY : Yb,
          Hb = bb.pseudoElementsCallback,
          Sb = void 0 === Hb ? AY : Hb,
          rb = bb.observeMutationsRoot,
          fb = void 0 === rb ? Pb : rb;
        sY = new gb((function(bb) {
          if (!aY) {
            var Lb = MQ();
            UL(bb).forEach((function(bb) {
              if ("childList" === bb.type && bb.addedNodes.length > 0 && !FY(bb.addedNodes[0]) && (uL.searchPseudoElements && Sb(bb.target), Qb(bb.target)), "attributes" === bb.type && bb.target.parentNode && uL.searchPseudoElements && Sb([bb.target], !0), "attributes" === bb.type && FY(bb.target) && ~OL.indexOf(bb.attributeName))
                if ("class" === bb.attributeName && function(bb) {
                    var Lb = bb.getAttribute ? bb.getAttribute(aL) : null,
                      Qb = bb.getAttribute ? bb.getAttribute(lL) : null;
                    return Lb && Qb
                  }(bb.target)) {
                  var Yb = EQ(ZL(bb.target)),
                    Hb = Yb.prefix,
                    rb = Yb.iconName;
                  bb.target.setAttribute(aL, Hb || Lb), rb && bb.target.setAttribute(lL, rb)
                } else(fb = bb.target) && fb.classList && fb.classList.contains && fb.classList.contains(uL.replacementClass) && Vb(bb.target);
              var fb
            }))
          }
        })), eb && sY.observe(fb, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function zY(bb) {
      var Lb, Qb, Yb = bb.getAttribute("data-prefix"),
        Vb = bb.getAttribute("data-icon"),
        Hb = void 0 !== bb.innerText ? bb.innerText.trim() : "",
        Sb = EQ(ZL(bb));
      return Sb.prefix || (Sb.prefix = MQ()), Yb && Vb && (Sb.prefix = Yb, Sb.iconName = Vb), Sb.iconName && Sb.prefix || (Sb.prefix && Hb.length > 0 && (Sb.iconName = (Lb = Sb.prefix, Qb = bb.innerText, (NQ[Lb] || {})[Qb] || eQ(Sb.prefix, FQ(bb.innerText)))), !Sb.iconName && uL.autoFetchSvg && bb.firstChild && bb.firstChild.nodeType === Node.TEXT_NODE && (Sb.iconName = bb.firstChild.data)), Sb
    }

    function PY(bb) {
      var Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Qb = zY(bb),
        Yb = Qb.iconName,
        Vb = Qb.prefix,
        Hb = Qb.rest,
        Sb = function(bb) {
          return UL(bb.attributes).reduce((function(bb, Lb) {
            return "class" !== bb.name && "style" !== bb.name && (bb[Lb.name] = Lb.value), bb
          }), {})
        }(bb),
        rb = cQ("parseNodeAttributes", {}, bb),
        mb = Lb.styleParser ? function(bb) {
          var Lb = bb.getAttribute("style"),
            Qb = [];
          return Lb && (Qb = Lb.split(";").reduce((function(bb, Lb) {
            var Qb = Lb.split(":"),
              Yb = Qb[0],
              Vb = Qb.slice(1);
            return Yb && Vb.length > 0 && (bb[Yb] = Vb.join(":").trim()), bb
          }), {})), Qb
        }(bb) : [];
      return fb({
        iconName: Yb,
        prefix: Vb,
        transform: WL,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Hb,
          styles: mb,
          attributes: Sb
        }
      }, rb)
    }
    var gY = VQ.styles;

    function JY(bb) {
      var Lb = "nest" === uL.autoReplaceSvg ? PY(bb, {
        styleParser: !1
      }) : PY(bb);
      return ~Lb.extra.classes.indexOf(IL) ? WQ("generateLayersText", bb, Lb) : WQ("generateSvgReplacementMutation", bb, Lb)
    }

    function eY(bb) {
      var Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!eb) return Promise.resolve();
      var Qb = Pb.documentElement.classList,
        Yb = function(bb) {
          return Qb.add("".concat(NL, "-").concat(bb))
        },
        Vb = function(bb) {
          return Qb.remove("".concat(NL, "-").concat(bb))
        },
        Hb = uL.autoFetchSvg ? [].concat(Ab(bL), Ab(AL)) : Mb.concat(Object.keys(gY));
      Hb.includes("fa") || Hb.push("fa");
      var Sb = [".".concat(IL, ":not([").concat(kL, "])")].concat(Hb.map((function(bb) {
        return ".".concat(bb, ":not([").concat(kL, "])")
      }))).join(", ");
      if (0 === Sb.length) return Promise.resolve();
      var rb = [];
      try {
        rb = UL(bb.querySelectorAll(Sb))
      } catch (Fb) {}
      if (!(rb.length > 0)) return Promise.resolve();
      Yb("pending"), Vb("complete");
      var fb = mY("onTree"),
        mb = rb.reduce((function(bb, Lb) {
          try {
            var Qb = JY(Lb);
            Qb && bb.push(Qb)
          } catch (Fb) {
            zL || "MissingIcon" === Fb.name && console.error(Fb)
          }
          return bb
        }), []);
      return new Promise((function(bb, Qb) {
        Promise.all(mb).then((function(Qb) {
          iY(Qb, (function() {
            Yb("active"), Yb("complete"), Vb("pending"), "function" === typeof Lb && Lb(), fb(), bb()
          }))
        })).catch((function(bb) {
          fb(), Qb(bb)
        }))
      }))
    }

    function KY(bb) {
      var Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      JY(bb).then((function(bb) {
        bb && iY([bb], Lb)
      }))
    }
    var pY = function(bb) {
        var Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qb = Lb.transform,
          Yb = void 0 === Qb ? WL : Qb,
          Vb = Lb.symbol,
          Hb = void 0 !== Vb && Vb,
          Sb = Lb.mask,
          rb = void 0 === Sb ? null : Sb,
          mb = Lb.maskId,
          Ab = void 0 === mb ? null : mb,
          Fb = Lb.classes,
          wb = void 0 === Fb ? [] : Fb,
          Xb = Lb.attributes,
          Gb = void 0 === Xb ? {} : Xb,
          Tb = Lb.styles,
          kb = void 0 === Tb ? {} : Tb;
        if (bb) {
          var ib = bb.prefix,
            ab = bb.iconName,
            lb = bb.icon;
          return RQ(fb({
            type: "icon"
          }, bb), (function() {
            return yQ("beforeDOMElementCreation", {
              iconDefinition: bb,
              params: Lb
            }), dQ({
              icons: {
                main: QY(lb),
                mask: rb ? QY(rb.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: ib,
              iconName: ab,
              transform: fb(fb({}, WL), Yb),
              symbol: Hb,
              maskId: Ab,
              extra: {
                attributes: Gb,
                styles: kb,
                classes: wb
              }
            })
          }))
        }
      },
      MY = {
        mixout: function() {
          return {
            icon: (bb = pY, function(Lb) {
              var Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Yb = (Lb || {}).icon ? Lb : DQ(Lb || {}),
                Vb = Qb.mask;
              return Vb && (Vb = (Vb || {}).icon ? Vb : DQ(Vb || {})), bb(Yb, fb(fb({}, Qb), {}, {
                mask: Vb
              }))
            })
          };
          var bb
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(bb) {
              return bb.treeCallback = eY, bb.nodeCallback = KY, bb
            }
          }
        },
        provides: function(bb) {
          bb.i2svg = function(bb) {
            var Lb = bb.node,
              Qb = void 0 === Lb ? Pb : Lb,
              Yb = bb.callback;
            return eY(Qb, void 0 === Yb ? function() {} : Yb)
          }, bb.generateSvgReplacementMutation = function(bb, Lb) {
            var Qb = Lb.iconName,
              Yb = Lb.prefix,
              Vb = Lb.transform,
              Hb = Lb.symbol,
              Sb = Lb.mask,
              rb = Lb.maskId,
              fb = Lb.extra;
            return new Promise((function(Lb, Ab) {
              Promise.all([VY(Qb, Yb), Sb.iconName ? VY(Sb.iconName, Sb.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Sb) {
                var Ab = mb(Sb, 2),
                  Fb = Ab[0],
                  wb = Ab[1];
                Lb([bb, dQ({
                  icons: {
                    main: Fb,
                    mask: wb
                  },
                  prefix: Yb,
                  iconName: Qb,
                  transform: Vb,
                  symbol: Hb,
                  maskId: rb,
                  extra: fb,
                  watchable: !0
                })])
              })).catch(Ab)
            }))
          }, bb.generateAbstractIcon = function(bb) {
            var Lb, Qb = bb.children,
              Yb = bb.attributes,
              Vb = bb.main,
              Hb = bb.transform,
              Sb = vL(bb.styles);
            return Sb.length > 0 && (Yb.style = Sb), RL(Hb) && (Lb = WQ("generateAbstractTransformGrouping", {
              main: Vb,
              transform: Hb,
              containerWidth: Vb.width,
              iconWidth: Vb.width
            })), Qb.push(Lb || Vb.icon), {
              children: Qb,
              attributes: Yb
            }
          }
        }
      },
      oY = {
        mixout: function() {
          return {
            layer: function(bb) {
              var Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Qb = Lb.classes,
                Yb = void 0 === Qb ? [] : Qb;
              return RQ({
                type: "layer"
              }, (function() {
                yQ("beforeDOMElementCreation", {
                  assembler: bb,
                  params: Lb
                });
                var Qb = [];
                return bb((function(bb) {
                  Array.isArray(bb) ? bb.map((function(bb) {
                    Qb = Qb.concat(bb.abstract)
                  })) : Qb = Qb.concat(bb.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(uL.cssPrefix, "-layers")].concat(Ab(Yb)).join(" ")
                  },
                  children: Qb
                }]
              }))
            }
          }
        }
      },
      jY = {
        mixout: function() {
          return {
            counter: function(bb) {
              var Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Qb = Lb.title,
                Yb = void 0 === Qb ? null : Qb,
                Vb = Lb.classes,
                Hb = void 0 === Vb ? [] : Vb,
                Sb = Lb.attributes,
                rb = void 0 === Sb ? {} : Sb,
                mb = Lb.styles,
                Fb = void 0 === mb ? {} : mb;
              return RQ({
                type: "counter",
                content: bb
              }, (function() {
                return yQ("beforeDOMElementCreation", {
                    content: bb,
                    params: Lb
                  }),
                  function(bb) {
                    var Lb = bb.content,
                      Qb = bb.extra,
                      Yb = fb(fb({}, Qb.attributes), {}, {
                        class: Qb.classes.join(" ")
                      }),
                      Vb = vL(Qb.styles);
                    Vb.length > 0 && (Yb.style = Vb);
                    var Hb = [];
                    return Hb.push({
                      tag: "span",
                      attributes: Yb,
                      children: [Lb]
                    }), Hb
                  }({
                    content: bb.toString(),
                    title: Yb,
                    extra: {
                      attributes: rb,
                      styles: Fb,
                      classes: ["".concat(uL.cssPrefix, "-layers-counter")].concat(Ab(Hb))
                    }
                  })
              }))
            }
          }
        }
      },
      IY = {
        mixout: function() {
          return {
            text: function(bb) {
              var Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Qb = Lb.transform,
                Yb = void 0 === Qb ? WL : Qb,
                Vb = Lb.classes,
                Hb = void 0 === Vb ? [] : Vb,
                Sb = Lb.attributes,
                rb = void 0 === Sb ? {} : Sb,
                mb = Lb.styles,
                Fb = void 0 === mb ? {} : mb;
              return RQ({
                type: "text",
                content: bb
              }, (function() {
                return yQ("beforeDOMElementCreation", {
                  content: bb,
                  params: Lb
                }), bY({
                  content: bb,
                  transform: fb(fb({}, WL), Yb),
                  extra: {
                    attributes: rb,
                    styles: Fb,
                    classes: ["".concat(uL.cssPrefix, "-layers-text")].concat(Ab(Hb))
                  }
                })
              }))
            }
          }
        },
        provides: function(bb) {
          bb.generateLayersText = function(bb, Lb) {
            var Qb = Lb.transform,
              Yb = Lb.extra,
              Vb = null,
              Hb = null;
            if (Kb) {
              var Sb = parseInt(getComputedStyle(bb).fontSize, 10),
                rb = bb.getBoundingClientRect();
              Vb = rb.width / Sb, Hb = rb.height / Sb
            }
            return Promise.resolve([bb, bY({
              content: bb.innerHTML,
              width: Vb,
              height: Hb,
              transform: Qb,
              extra: Yb,
              watchable: !0
            })])
          }
        }
      },
      EY = new RegExp('"', "ug"),
      OY = [1105920, 1112319],
      BY = fb(fb(fb(fb({}, {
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
      hY = Object.keys(BY).reduce((function(bb, Lb) {
        return bb[Lb.toLowerCase()] = BY[Lb], bb
      }), {}),
      tY = Object.keys(hY).reduce((function(bb, Lb) {
        var Qb = hY[Lb];
        return bb[Lb] = Qb[900] || Ab(Object.entries(Qb))[0][1], bb
      }), {});

    function CY(bb, Lb) {
      var Qb = "".concat("data-fa-pseudo-element-pending").concat(Lb.replace(":", "-"));
      return new Promise((function(Yb, Vb) {
        if (null !== bb.getAttribute(Qb)) return Yb();
        var Hb = UL(bb.children).filter((function(bb) {
            return bb.getAttribute(iL) === Lb
          }))[0],
          Sb = zb.getComputedStyle(bb, Lb),
          rb = Sb.getPropertyValue("font-family"),
          mb = rb.match(EL),
          Fb = Sb.getPropertyValue("font-weight"),
          wb = Sb.getPropertyValue("content");
        if (Hb && !mb) return bb.removeChild(Hb), Yb();
        if (mb && "none" !== wb && "" !== wb) {
          var Xb = Sb.getPropertyValue("content"),
            Gb = function(bb, Lb) {
              var Qb = bb.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Yb = parseInt(Lb),
                Vb = isNaN(Yb) ? "normal" : Yb;
              return (hY[Qb] || {})[Vb] || tY[Qb]
            }(rb, Fb),
            Tb = function(bb) {
              return FQ(Ab(bb.replace(EY, ""))[0] || "")
            }(Xb),
            kb = mb[0].startsWith("FontAwesome"),
            ib = function(bb) {
              var Lb = bb.getPropertyValue("font-feature-settings").includes("ss01"),
                Qb = bb.getPropertyValue("content").replace(EY, ""),
                Yb = Qb.codePointAt(0),
                Vb = Yb >= OY[0] && Yb <= OY[1],
                Hb = 2 === Qb.length && Qb[0] === Qb[1];
              return Vb || Hb || Lb
            }(Sb),
            ab = eQ(Gb, Tb),
            lb = ab;
          if (kb) {
            var Nb = function(bb) {
              var Lb = xQ[bb],
                Qb = eQ("fas", bb);
              return Lb || (Qb ? {
                prefix: "fas",
                iconName: Qb
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Tb);
            Nb.iconName && Nb.prefix && (ab = Nb.iconName, Gb = Nb.prefix)
          }
          if (!ab || ib || Hb && Hb.getAttribute(aL) === Gb && Hb.getAttribute(lL) === lb) Yb();
          else {
            bb.setAttribute(Qb, lb), Hb && bb.removeChild(Hb);
            var sb = {
                iconName: null,
                prefix: null,
                transform: WL,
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
              xb = sb.extra;
            xb.attributes[iL] = Lb, VY(ab, Gb).then((function(Vb) {
              var Hb = dQ(fb(fb({}, sb), {}, {
                  icons: {
                    main: Vb,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Gb,
                  iconName: lb,
                  extra: xb,
                  watchable: !0
                })),
                Sb = Pb.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Lb ? bb.insertBefore(Sb, bb.firstChild) : bb.appendChild(Sb), Sb.outerHTML = Hb.map((function(bb) {
                return fQ(bb)
              })).join("\n"), bb.removeAttribute(Qb), Yb()
            })).catch(Vb)
          }
        } else Yb()
      }))
    }

    function qY(bb) {
      return Promise.all([CY(bb, "::before"), CY(bb, "::after")])
    }

    function uY(bb) {
      return bb.parentNode !== document.head && !~sL.indexOf(bb.tagName.toUpperCase()) && !bb.getAttribute(iL) && (!bb.parentNode || "svg" !== bb.parentNode.tagName)
    }
    var cY = function(bb) {
        return !!bb && xL.some((function(Lb) {
          return bb.includes(Lb)
        }))
      },
      yY = function(bb) {
        if (!bb) return [];
        var Lb = new Set,
          Qb = bb.split(/,(?![^()]*\))/).map((function(bb) {
            return bb.trim()
          }));
        Qb = Qb.flatMap((function(bb) {
          return bb.includes("(") ? bb : bb.split(",").map((function(bb) {
            return bb.trim()
          }))
        }));
        var Yb, Vb = Hb(Qb);
        try {
          for (Vb.s(); !(Yb = Vb.n()).done;) {
            var Sb = Yb.value;
            if (cY(Sb)) {
              var rb = xL.reduce((function(bb, Lb) {
                return bb.replace(Lb, "")
              }), Sb);
              "" !== rb && "*" !== rb && Lb.add(rb)
            }
          }
        } catch (fb) {
          Vb.e(fb)
        } finally {
          Vb.f()
        }
        return Lb
      };

    function WY(bb) {
      if (eb) {
        var Lb;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Lb = bb;
        else if (uL.searchPseudoElementsFullScan) Lb = bb.querySelectorAll("*");
        else {
          var Qb, Yb = new Set,
            Vb = Hb(document.styleSheets);
          try {
            for (Vb.s(); !(Qb = Vb.n()).done;) {
              var Sb = Qb.value;
              try {
                var rb, fb = Hb(Sb.cssRules);
                try {
                  for (fb.s(); !(rb = fb.n()).done;) {
                    var mb, Ab = rb.value,
                      Fb = Hb(yY(Ab.selectorText));
                    try {
                      for (Fb.s(); !(mb = Fb.n()).done;) {
                        var wb = mb.value;
                        Yb.add(wb)
                      }
                    } catch (Gb) {
                      Fb.e(Gb)
                    } finally {
                      Fb.f()
                    }
                  }
                } catch (Gb) {
                  fb.e(Gb)
                } finally {
                  fb.f()
                }
              } catch (Tb) {
                uL.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Sb.href, " (").concat(Tb.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Gb) {
            Vb.e(Gb)
          } finally {
            Vb.f()
          }
          if (!Yb.size) return;
          var Xb = Array.from(Yb).join(", ");
          try {
            Lb = bb.querySelectorAll(Xb)
          } catch (kb) {}
        }
        return new Promise((function(bb, Qb) {
          var Yb = UL(Lb).filter(uY).map(qY),
            Vb = mY("searchPseudoElements");
          lY(), Promise.all(Yb).then((function() {
            Vb(), NY(), bb()
          })).catch((function() {
            Vb(), NY(), Qb()
          }))
        }))
      }
    }
    var DY = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(bb) {
              return bb.pseudoElementsCallback = WY, bb
            }
          }
        },
        provides: function(bb) {
          bb.pseudoElements2svg = function(bb) {
            var Lb = bb.node,
              Qb = void 0 === Lb ? Pb : Lb;
            uL.searchPseudoElements && WY(Qb)
          }
        }
      },
      UY = !1,
      ZY = function(bb) {
        return bb.toLowerCase().split(" ").reduce((function(bb, Lb) {
          var Qb = Lb.toLowerCase().split("-"),
            Yb = Qb[0],
            Vb = Qb.slice(1).join("-");
          if (Yb && "h" === Vb) return bb.flipX = !0, bb;
          if (Yb && "v" === Vb) return bb.flipY = !0, bb;
          if (Vb = parseFloat(Vb), isNaN(Vb)) return bb;
          switch (Yb) {
            case "grow":
              bb.size = bb.size + Vb;
              break;
            case "shrink":
              bb.size = bb.size - Vb;
              break;
            case "left":
              bb.x = bb.x - Vb;
              break;
            case "right":
              bb.x = bb.x + Vb;
              break;
            case "up":
              bb.y = bb.y - Vb;
              break;
            case "down":
              bb.y = bb.y + Vb;
              break;
            case "rotate":
              bb.rotate = bb.rotate + Vb
          }
          return bb
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      nY = {
        mixout: function() {
          return {
            parse: {
              transform: function(bb) {
                return ZY(bb)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(bb, Lb) {
              var Qb = Lb.getAttribute("data-fa-transform");
              return Qb && (bb.transform = ZY(Qb)), bb
            }
          }
        },
        provides: function(bb) {
          bb.generateAbstractTransformGrouping = function(bb) {
            var Lb = bb.main,
              Qb = bb.transform,
              Yb = bb.containerWidth,
              Vb = bb.iconWidth,
              Hb = {
                transform: "translate(".concat(Yb / 2, " 256)")
              },
              Sb = "translate(".concat(32 * Qb.x, ", ").concat(32 * Qb.y, ") "),
              rb = "scale(".concat(Qb.size / 16 * (Qb.flipX ? -1 : 1), ", ").concat(Qb.size / 16 * (Qb.flipY ? -1 : 1), ") "),
              mb = "rotate(".concat(Qb.rotate, " 0 0)"),
              Ab = {
                outer: Hb,
                inner: {
                  transform: "".concat(Sb, " ").concat(rb, " ").concat(mb)
                },
                path: {
                  transform: "translate(".concat(Vb / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: fb({}, Ab.outer),
              children: [{
                tag: "g",
                attributes: fb({}, Ab.inner),
                children: [{
                  tag: Lb.icon.tag,
                  children: Lb.icon.children,
                  attributes: fb(fb({}, Lb.icon.attributes), Ab.path)
                }]
              }]
            }
          }
        }
      },
      vY = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function RY(bb) {
      var Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return bb.attributes && (bb.attributes.fill || Lb) && (bb.attributes.fill = "black"), bb
    }
    var dY = {
        hooks: function() {
          return {
            parseNodeAttributes: function(bb, Lb) {
              var Qb = Lb.getAttribute("data-fa-mask"),
                Yb = Qb ? EQ(Qb.split(" ").map((function(bb) {
                  return bb.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Yb.prefix || (Yb.prefix = MQ()), bb.mask = Yb, bb.maskId = Lb.getAttribute("data-fa-mask-id"), bb
            }
          }
        },
        provides: function(bb) {
          bb.generateAbstractMask = function(bb) {
            var Lb, Qb = bb.children,
              Yb = bb.attributes,
              Vb = bb.main,
              Hb = bb.mask,
              Sb = bb.maskId,
              rb = bb.transform,
              mb = Vb.width,
              Ab = Vb.icon,
              Fb = Hb.width,
              wb = Hb.icon,
              Xb = function(bb) {
                var Lb = bb.transform,
                  Qb = bb.containerWidth,
                  Yb = bb.iconWidth,
                  Vb = {
                    transform: "translate(".concat(Qb / 2, " 256)")
                  },
                  Hb = "translate(".concat(32 * Lb.x, ", ").concat(32 * Lb.y, ") "),
                  Sb = "scale(".concat(Lb.size / 16 * (Lb.flipX ? -1 : 1), ", ").concat(Lb.size / 16 * (Lb.flipY ? -1 : 1), ") "),
                  rb = "rotate(".concat(Lb.rotate, " 0 0)");
                return {
                  outer: Vb,
                  inner: {
                    transform: "".concat(Hb, " ").concat(Sb, " ").concat(rb)
                  },
                  path: {
                    transform: "translate(".concat(Yb / 2 * -1, " -256)")
                  }
                }
              }({
                transform: rb,
                containerWidth: Fb,
                iconWidth: mb
              }),
              Gb = {
                tag: "rect",
                attributes: fb(fb({}, vY), {}, {
                  fill: "white"
                })
              },
              Tb = Ab.children ? {
                children: Ab.children.map(RY)
              } : {},
              kb = {
                tag: "g",
                attributes: fb({}, Xb.inner),
                children: [RY(fb({
                  tag: Ab.tag,
                  attributes: fb(fb({}, Ab.attributes), Xb.path)
                }, Tb))]
              },
              ib = {
                tag: "g",
                attributes: fb({}, Xb.outer),
                children: [kb]
              },
              ab = "mask-".concat(Sb || DL()),
              lb = "clip-".concat(Sb || DL()),
              Nb = {
                tag: "mask",
                attributes: fb(fb({}, vY), {}, {
                  id: ab,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Gb, ib]
              },
              sb = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: lb
                  },
                  children: (Lb = wb, "g" === Lb.tag ? Lb.children : [Lb])
                }, Nb]
              };
            return Qb.push(sb, {
              tag: "rect",
              attributes: fb({
                fill: "currentColor",
                "clip-path": "url(#".concat(lb, ")"),
                mask: "url(#".concat(ab, ")")
              }, vY)
            }), {
              children: Qb,
              attributes: Yb
            }
          }
        }
      },
      bV = {
        provides: function(bb) {
          var Lb = !1;
          zb.matchMedia && (Lb = zb.matchMedia("(prefers-reduced-motion: reduce)").matches), bb.missingIconAbstract = function() {
            var bb = [],
              Qb = {
                fill: "currentColor"
              },
              Yb = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            bb.push({
              tag: "path",
              attributes: fb(fb({}, Qb), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Vb = fb(fb({}, Yb), {}, {
                attributeName: "opacity"
              }),
              Hb = {
                tag: "circle",
                attributes: fb(fb({}, Qb), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Lb || Hb.children.push({
              tag: "animate",
              attributes: fb(fb({}, Yb), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: fb(fb({}, Vb), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), bb.push(Hb), bb.push({
              tag: "path",
              attributes: fb(fb({}, Qb), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Lb ? [] : [{
                tag: "animate",
                attributes: fb(fb({}, Vb), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Lb || bb.push({
              tag: "path",
              attributes: fb(fb({}, Qb), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: fb(fb({}, Vb), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: bb
            }
          }
        }
      };
    ! function(bb, Lb) {
      var Qb = Lb.mixoutsTo;
      tQ = bb, CQ = {}, Object.keys(qQ).forEach((function(bb) {
        -1 === uQ.indexOf(bb) && delete qQ[bb]
      })), tQ.forEach((function(bb) {
        var Lb = bb.mixout ? bb.mixout() : {};
        if (Object.keys(Lb).forEach((function(bb) {
            "function" === typeof Lb[bb] && (Qb[bb] = Lb[bb]), "object" === wb(Lb[bb]) && Object.keys(Lb[bb]).forEach((function(Yb) {
              Qb[bb] || (Qb[bb] = {}), Qb[bb][Yb] = Lb[bb][Yb]
            }))
          })), bb.hooks) {
          var Yb = bb.hooks();
          Object.keys(Yb).forEach((function(bb) {
            CQ[bb] || (CQ[bb] = []), CQ[bb].push(Yb[bb])
          }))
        }
        bb.provides && bb.provides(qQ)
      }))
    }([QQ, MY, oY, jY, IY, DY, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              lY(), UY = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            xY(cQ("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            sY && sY.disconnect()
          },
          watch: function(bb) {
            var Lb = bb.observeMutationsRoot;
            UY ? NY() : xY(cQ("mutationObserverCallbacks", {
              observeMutationsRoot: Lb
            }))
          }
        }
      }
    }, nY, dY, bV, {
      hooks: function() {
        return {
          parseNodeAttributes: function(bb, Lb) {
            var Qb = Lb.getAttribute("data-fa-symbol"),
              Yb = null !== Qb && ("" === Qb || Qb);
            return bb.symbol = Yb, bb
          }
        }
      }
    }], {
      mixoutsTo: nQ
    });
    var LV = nQ.noAuto,
      QV = nQ.config,
      YV = nQ.library,
      VV = nQ.dom,
      HV = nQ.parse,
      SV = nQ.findIconDefinition,
      rV = nQ.toHtml,
      fV = nQ.icon,
      mV = nQ.layer,
      AV = nQ.text,
      FV = nQ.counter
  },
  8790: bb => {
    bb.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);