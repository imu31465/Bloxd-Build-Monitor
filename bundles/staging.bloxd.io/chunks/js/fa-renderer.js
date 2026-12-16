/*! For license information please see awn0ps.fa-renderer.174cea9a.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  9820: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      FontAwesomeIcon: () => dw
    });
    var Fw = Uw(9815),
      Dw = Uw(7966),
      uw = Uw.n(Dw),
      jw = Uw(76);

    function pw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function ow(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww, Pw) {
          if ("object" != typeof ww || !ww) return ww;
          var Uw = ww[Symbol.toPrimitive];
          if (void 0 !== Uw) {
            var Fw = Uw.call(ww, Pw || "default");
            if ("object" != typeof Fw) return Fw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == typeof Pw ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Lw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function Kw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Lw(Object(Uw), !0).forEach((function(Pw) {
          ow(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Lw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function tw(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || hw(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ew(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return pw(ww)
      }(ww) || function(ww) {
        if ("undefined" != typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || hw(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Qw(ww) {
      return Qw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Qw(ww)
    }

    function hw(ww, Pw) {
      if (ww) {
        if ("string" == typeof ww) return pw(ww, Pw);
        var Uw = {}.toString.call(ww).slice(8, -1);
        return "Object" === Uw && ww.constructor && (Uw = ww.constructor.name), "Map" === Uw || "Set" === Uw ? Array.from(ww) : "Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw) ? pw(ww, Pw) : void 0
      }
    }
    var Ew;
    try {
      var Zw = Uw(9825);
      Ew = Zw.version
    } catch (qw) {
      Ew = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function gw(ww) {
      var Pw = ww.beat,
        Uw = ww.fade,
        Fw = ww.beatFade,
        Dw = ww.bounce,
        uw = ww.shake,
        jw = ww.flash,
        pw = ww.spin,
        Lw = ww.spinPulse,
        Kw = ww.spinReverse,
        ew = ww.pulse,
        Qw = ww.fixedWidth,
        hw = ww.inverse,
        Zw = ww.border,
        gw = ww.listItem,
        Ww = ww.flip,
        nw = ww.size,
        sw = ww.rotation,
        aw = ww.pull,
        Aw = ww.swapOpacity,
        lw = ww.rotateBy,
        dw = ww.widthAuto,
        Hw = function(ww, Pw) {
          for (var Uw = tw(ww.split("-"), 2), Fw = Uw[0], Dw = Uw[1], uw = tw(Pw.split("-"), 2), jw = uw[0], pw = uw[1], ow = Fw.split("."), Lw = jw.split("."), Kw = 0; Kw < Math.max(ow.length, Lw.length); Kw++) {
            var ew = ow[Kw] || "0",
              Qw = Lw[Kw] || "0",
              hw = parseInt(ew, 10),
              Ew = parseInt(Qw, 10);
            if (hw !== Ew) return hw > Ew
          }
          for (var Zw = 0; Zw < Math.max(ow.length, Lw.length); Zw++) {
            var gw = ow[Zw] || "0",
              Ww = Lw[Zw] || "0";
            if (gw !== Ww && gw.length !== Ww.length) return gw.length < Ww.length
          }
          return !(Dw && !pw)
        }(Ew, "7.0.0"),
        qw = ow(ow(ow(ow(ow(ow({
          "fa-beat": Pw,
          "fa-fade": Uw,
          "fa-beat-fade": Fw,
          "fa-bounce": Dw,
          "fa-shake": uw,
          "fa-flash": jw,
          "fa-spin": pw,
          "fa-spin-reverse": Kw,
          "fa-spin-pulse": Lw,
          "fa-pulse": ew,
          "fa-fw": Qw,
          "fa-inverse": hw,
          "fa-border": Zw,
          "fa-li": gw,
          "fa-flip": !0 === Ww,
          "fa-flip-horizontal": "horizontal" === Ww || "both" === Ww,
          "fa-flip-vertical": "vertical" === Ww || "both" === Ww
        }, "fa-".concat(nw), "undefined" !== typeof nw && null !== nw), "fa-rotate-".concat(sw), "undefined" !== typeof sw && null !== sw && 0 !== sw), "fa-pull-".concat(aw), "undefined" !== typeof aw && null !== aw), "fa-swap-opacity", Aw), "fa-rotate-by", Hw && lw), "fa-width-auto", Hw && dw);
      return Object.keys(qw).map((function(ww) {
        return qw[ww] ? ww : null
      })).filter((function(ww) {
        return ww
      }))
    }

    function Ww(ww) {
      return Pw = ww, (Pw -= 0) === Pw ? ww : (ww = ww.replace(/[\-_\s]+(.)?/g, (function(ww, Pw) {
        return Pw ? Pw.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ww.substr(1);
      var Pw
    }
    var nw = ["style"];
    var sw = !1;
    try {
      sw = !0
    } catch (qw) {}

    function aw(ww) {
      return ww && "object" === Qw(ww) && ww.prefix && ww.iconName && ww.icon ? ww : Fw.parse.icon ? Fw.parse.icon(ww) : null === ww ? null : ww && "object" === Qw(ww) && ww.prefix && ww.iconName ? ww : Array.isArray(ww) && 2 === ww.length ? {
        prefix: ww[0],
        iconName: ww[1]
      } : "string" === typeof ww ? {
        prefix: "fas",
        iconName: ww
      } : void 0
    }

    function Aw(ww, Pw) {
      return Array.isArray(Pw) && Pw.length > 0 || !Array.isArray(Pw) && Pw ? ow({}, ww, Pw) : {}
    }
    var lw = {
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
      dw = jw.forwardRef((function(ww, Pw) {
        var Uw = Kw(Kw({}, lw), ww),
          Dw = Uw.icon,
          uw = Uw.mask,
          jw = Uw.symbol,
          pw = Uw.className,
          ow = Uw.title,
          Lw = Uw.titleId,
          tw = Uw.maskId,
          Qw = aw(Dw),
          hw = Aw("classes", [].concat(ew(gw(Uw)), ew((pw || "").split(" ")))),
          Ew = Aw("transform", "string" === typeof Uw.transform ? Fw.parse.transform(Uw.transform) : Uw.transform),
          Zw = Aw("mask", aw(uw)),
          Ww = (0, Fw.icon)(Qw, Kw(Kw(Kw(Kw({}, hw), Ew), Zw), {}, {
            symbol: jw,
            title: ow,
            titleId: Lw,
            maskId: tw
          }));
        if (!Ww) return function() {
          var ww;
          !sw && console && "function" === typeof console.error && (ww = console).error.apply(ww, arguments)
        }("Could not find icon", Qw), null;
        var nw = Ww.abstract,
          dw = {
            ref: Pw
          };
        return Object.keys(Uw).forEach((function(ww) {
          lw.hasOwnProperty(ww) || (dw[ww] = Uw[ww])
        })), Hw(nw[0], dw)
      }));
    dw.displayName = "FontAwesomeIcon", dw.propTypes = {
      beat: uw().bool,
      border: uw().bool,
      beatFade: uw().bool,
      bounce: uw().bool,
      className: uw().string,
      fade: uw().bool,
      flash: uw().bool,
      mask: uw().oneOfType([uw().object, uw().array, uw().string]),
      maskId: uw().string,
      fixedWidth: uw().bool,
      inverse: uw().bool,
      flip: uw().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: uw().oneOfType([uw().object, uw().array, uw().string]),
      listItem: uw().bool,
      pull: uw().oneOf(["right", "left"]),
      pulse: uw().bool,
      rotation: uw().oneOf([0, 90, 180, 270]),
      rotateBy: uw().bool,
      shake: uw().bool,
      size: uw().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: uw().bool,
      spinPulse: uw().bool,
      spinReverse: uw().bool,
      symbol: uw().oneOfType([uw().bool, uw().string]),
      title: uw().string,
      titleId: uw().string,
      transform: uw().oneOfType([uw().string, uw().object]),
      swapOpacity: uw().bool,
      widthAuto: uw().bool
    };
    var Hw = function ww(Pw, Uw) {
      var Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Uw) return Uw;
      var Dw = (Uw.children || []).map((function(Uw) {
          return ww(Pw, Uw)
        })),
        uw = Object.keys(Uw.attributes || {}).reduce((function(ww, Pw) {
          var Fw = Uw.attributes[Pw];
          switch (Pw) {
            case "class":
              ww.attrs.className = Fw, delete Uw.attributes.class;
              break;
            case "style":
              ww.attrs.style = Fw.split(";").map((function(ww) {
                return ww.trim()
              })).filter((function(ww) {
                return ww
              })).reduce((function(ww, Pw) {
                var Uw, Fw = Pw.indexOf(":"),
                  Dw = Ww(Pw.slice(0, Fw)),
                  uw = Pw.slice(Fw + 1).trim();
                return Dw.startsWith("webkit") ? ww[(Uw = Dw, Uw.charAt(0).toUpperCase() + Uw.slice(1))] = uw : ww[Dw] = uw, ww
              }), {});
              break;
            default:
              0 === Pw.indexOf("aria-") || 0 === Pw.indexOf("data-") ? ww.attrs[Pw.toLowerCase()] = Fw : ww.attrs[Ww(Pw)] = Fw
          }
          return ww
        }), {
          attrs: {}
        }),
        jw = Fw.style,
        pw = void 0 === jw ? {} : jw,
        ow = function(ww, Pw) {
          if (null == ww) return {};
          var Uw, Fw, Dw = function(ww, Pw) {
            if (null == ww) return {};
            var Uw = {};
            for (var Fw in ww)
              if ({}.hasOwnProperty.call(ww, Fw)) {
                if (-1 !== Pw.indexOf(Fw)) continue;
                Uw[Fw] = ww[Fw]
              } return Uw
          }(ww, Pw);
          if (Object.getOwnPropertySymbols) {
            var uw = Object.getOwnPropertySymbols(ww);
            for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], -1 === Pw.indexOf(Uw) && {}.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
          }
          return Dw
        }(Fw, nw);
      return uw.attrs.style = Kw(Kw({}, uw.attrs.style), pw), Pw.apply(void 0, [Uw.tag, Kw(Kw({}, uw.attrs), ow)].concat(ew(Dw)))
    }.bind(null, jw.createElement)
  },
  7971: (ww, Pw, Uw) => {
    var Fw = Uw(7974);

    function Dw() {}

    function uw() {}
    uw.resetWarningCache = Dw, ww.exports = function() {
      function ww(ww, Pw, Uw, Dw, uw, jw) {
        if (jw !== Fw) {
          var pw = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pw.name = "Invariant Violation", pw
        }
      }

      function Pw() {
        return ww
      }
      ww.isRequired = ww;
      var Uw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: Pw,
        element: ww,
        elementType: ww,
        instanceOf: Pw,
        node: ww,
        objectOf: Pw,
        oneOf: Pw,
        oneOfType: Pw,
        shape: Pw,
        exact: Pw,
        checkPropTypes: uw,
        resetWarningCache: Dw
      };
      return Uw.PropTypes = Uw, Uw
    }
  },
  7966: (ww, Pw, Uw) => {
    ww.exports = Uw(7971)()
  },
  7974: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9815: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function Dw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, tw(Fw.key), Fw)
      }
    }

    function uw(ww, Pw) {
      var Uw = "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
      if (!Uw) {
        if (Array.isArray(ww) || (Uw = Qw(ww)) || Pw && ww && "number" == typeof ww.length) {
          Uw && (ww = Uw);
          var Fw = 0,
            Dw = function() {};
          return {
            s: Dw,
            n: function() {
              return Fw >= ww.length ? {
                done: !0
              } : {
                done: !1,
                value: ww[Fw++]
              }
            },
            e: function(ww) {
              throw ww
            },
            f: Dw
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var uw, jw = !0,
        pw = !1;
      return {
        s: function() {
          Uw = Uw.call(ww)
        },
        n: function() {
          var ww = Uw.next();
          return jw = ww.done, ww
        },
        e: function(ww) {
          pw = !0, uw = ww
        },
        f: function() {
          try {
            jw || null == Uw.return || Uw.return()
          } finally {
            if (pw) throw uw
          }
        }
      }
    }

    function jw(ww, Pw, Uw) {
      return (Pw = tw(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function pw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function ow(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? pw(Object(Uw), !0).forEach((function(Pw) {
          jw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : pw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function Lw(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != Uw) {
          var Fw, Dw, uw, jw, pw = [],
            ow = !0,
            Lw = !1;
          try {
            if (uw = (Uw = Uw.call(ww)).next, 0 === Pw) {
              if (Object(Uw) !== Uw) return;
              ow = !1
            } else
              for (; !(ow = (Fw = uw.call(Uw)).done) && (pw.push(Fw.value), pw.length !== Pw); ow = !0);
          } catch (ww) {
            Lw = !0, Dw = ww
          } finally {
            try {
              if (!ow && null != Uw.return && (jw = Uw.return(), Object(jw) !== jw)) return
            } finally {
              if (Lw) throw Dw
            }
          }
          return pw
        }
      }(ww, Pw) || Qw(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Fw(ww)
      }(ww) || function(ww) {
        if ("undefined" != typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || Qw(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tw(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != typeof ww || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != typeof Fw) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == typeof Pw ? Pw : Pw + ""
    }

    function ew(ww) {
      return ew = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, ew(ww)
    }

    function Qw(ww, Pw) {
      if (ww) {
        if ("string" == typeof ww) return Fw(ww, Pw);
        var Uw = {}.toString.call(ww).slice(8, -1);
        return "Object" === Uw && ww.constructor && (Uw = ww.constructor.name), "Map" === Uw || "Set" === Uw ? Array.from(ww) : "Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw) ? Fw(ww, Pw) : void 0
      }
    }
    Uw.r(Pw), Uw.d(Pw, {
      api: () => XU,
      config: () => FD,
      counter: () => eD,
      dom: () => uD,
      findIconDefinition: () => pD,
      icon: () => LD,
      layer: () => KD,
      library: () => DD,
      noAuto: () => UD,
      parse: () => jD,
      text: () => tD,
      toHtml: () => oD
    });
    var hw = function() {},
      Ew = {},
      Zw = {},
      gw = null,
      Ww = {
        mark: hw,
        measure: hw
      };
    try {
      "undefined" !== typeof window && (Ew = window), "undefined" !== typeof document && (Zw = document), "undefined" !== typeof MutationObserver && (gw = MutationObserver), "undefined" !== typeof performance && (Ww = performance)
    } catch (Ow) {}
    var nw, sw, aw = (Ew.navigator || {}).userAgent,
      Aw = void 0 === aw ? "" : aw,
      lw = Ew,
      dw = Zw,
      Hw = gw,
      qw = Ww,
      Mw = (lw.document, !!dw.documentElement && !!dw.head && "function" === typeof dw.addEventListener && "function" === typeof dw.createElement),
      mw = ~Aw.indexOf("MSIE") || ~Aw.indexOf("Trident/"),
      fw = {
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
      Bw = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      zw = "classic",
      Yw = "duotone",
      Sw = "sharp",
      iw = "sharp-duotone",
      kw = "chisel",
      xw = "etch",
      Gw = "graphite",
      vw = "jelly",
      Cw = "jelly-duo",
      yw = "jelly-fill",
      Rw = "notdog",
      Ow = "notdog-duo",
      Tw = "slab",
      Jw = "slab-press",
      Vw = "thumbprint",
      rw = "utility",
      Iw = "utility-duo",
      Xw = "utility-fill",
      Nw = "whiteboard",
      bw = [zw, Yw, Sw, iw, kw, xw, Gw, vw, Cw, yw, Rw, Ow, Tw, Jw, Vw, rw, Iw, Xw, Nw],
      wP = (jw(jw(jw(jw(jw(jw(jw(jw(jw(jw(nw = {}, zw, "Classic"), Yw, "Duotone"), Sw, "Sharp"), iw, "Sharp Duotone"), kw, "Chisel"), xw, "Etch"), Gw, "Graphite"), vw, "Jelly"), Cw, "Jelly Duo"), yw, "Jelly Fill"), jw(jw(jw(jw(jw(jw(jw(jw(jw(nw, Rw, "Notdog"), Ow, "Notdog Duo"), Tw, "Slab"), Jw, "Slab Press"), Vw, "Thumbprint"), rw, "Utility"), Iw, "Utility Duo"), Xw, "Utility Fill"), Nw, "Whiteboard"), new Map([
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
      PP = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      UP = {
        fak: "kit",
        "fa-kit": "kit"
      },
      FP = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      DP = (jw(jw({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      uP = {
        "kit-duotone": "fakd"
      },
      jP = "duotone-group",
      pP = "swap-opacity",
      oP = "primary",
      LP = "secondary",
      KP = (jw(jw(jw(jw(jw(jw(jw(jw(jw(jw(sw = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), jw(jw(jw(jw(jw(jw(jw(jw(jw(sw, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), jw(jw({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      tP = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      eP = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      QP = eP.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      hP = [].concat(Kw(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", jP, pP, oP, LP]).concat(eP.map((function(ww) {
        return "".concat(ww, "x")
      }))).concat(QP.map((function(ww) {
        return "w-".concat(ww)
      }))),
      EP = "___FONT_AWESOME___",
      ZP = "svg-inline--fa",
      gP = "data-fa-i2svg",
      WP = "data-fa-pseudo-element",
      nP = "data-prefix",
      sP = "data-icon",
      aP = "fontawesome-i2svg",
      AP = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      lP = ["::before", "::after", ":before", ":after"],
      dP = function() {
        try {
          return !0
        } catch (ww) {
          return !1
        }
      }();

    function HP(ww) {
      return new Proxy(ww, {
        get: function(ww, Pw) {
          return Pw in ww ? ww[Pw] : ww[zw]
        }
      })
    }
    var qP = ow({}, fw);
    qP[zw] = ow(ow(ow(ow({}, {
      "fa-duotone": "duotone"
    }), fw[zw]), UP), FP);
    var MP = HP(qP),
      mP = ow({}, {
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
    mP[zw] = ow(ow(ow(ow({}, {
      duotone: "fad"
    }), mP[zw]), DP), uP);
    var fP = HP(mP),
      BP = ow({}, KP);
    BP[zw] = ow(ow({}, BP[zw]), {
      fak: "fa-kit"
    });
    var zP = HP(BP),
      YP = ow({}, {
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
    YP[zw] = ow(ow({}, YP[zw]), {
      "fa-kit": "fak"
    });
    HP(YP);
    var SP = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      iP = "fa-layers-text",
      kP = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      xP = (HP(ow({}, {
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
      GP = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      vP = [].concat(Kw(["kit"]), Kw(hP)),
      CP = lw.FontAwesomeConfig || {};
    if (dw && "function" === typeof dw.querySelector) {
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
      ].forEach((function(ww) {
        var Pw = Lw(ww, 2),
          Uw = Pw[0],
          Fw = Pw[1],
          Dw = function(ww) {
            return "" === ww || "false" !== ww && ("true" === ww || ww)
          }(function(ww) {
            var Pw = dw.querySelector("script[" + ww + "]");
            if (Pw) return Pw.getAttribute(ww)
          }(Uw));
        void 0 !== Dw && null !== Dw && (CP[Fw] = Dw)
      }))
    }
    var yP = {
      styleDefault: "solid",
      familyDefault: zw,
      cssPrefix: "fa",
      replacementClass: ZP,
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
    CP.familyPrefix && (CP.cssPrefix = CP.familyPrefix);
    var RP = ow(ow({}, yP), CP);
    RP.autoReplaceSvg || (RP.observeMutations = !1);
    var OP = {};
    Object.keys(yP).forEach((function(ww) {
      Object.defineProperty(OP, ww, {
        enumerable: !0,
        set: function(Pw) {
          RP[ww] = Pw, cP.forEach((function(ww) {
            return ww(OP)
          }))
        },
        get: function() {
          return RP[ww]
        }
      })
    })), Object.defineProperty(OP, "familyPrefix", {
      enumerable: !0,
      set: function(ww) {
        RP.cssPrefix = ww, cP.forEach((function(ww) {
          return ww(OP)
        }))
      },
      get: function() {
        return RP.cssPrefix
      }
    }), lw.FontAwesomeConfig = OP;
    var cP = [];
    var TP = 16,
      JP = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function VP() {
      for (var ww = 12, Pw = ""; ww-- > 0;) Pw += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Pw
    }

    function rP(ww) {
      for (var Pw = [], Uw = (ww || []).length >>> 0; Uw--;) Pw[Uw] = ww[Uw];
      return Pw
    }

    function IP(ww) {
      return ww.classList ? rP(ww.classList) : (ww.getAttribute("class") || "").split(" ").filter((function(ww) {
        return ww
      }))
    }

    function XP(ww) {
      return "".concat(ww).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function NP(ww) {
      return Object.keys(ww || {}).reduce((function(Pw, Uw) {
        return Pw + "".concat(Uw, ": ").concat(ww[Uw].trim(), ";")
      }), "")
    }

    function bP(ww) {
      return ww.size !== JP.size || ww.x !== JP.x || ww.y !== JP.y || ww.rotate !== JP.rotate || ww.flipX || ww.flipY
    }

    function wU() {
      var ww = "fa",
        Pw = ZP,
        Uw = OP.cssPrefix,
        Fw = OP.replacementClass,
        Dw = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Uw !== ww || Fw !== Pw) {
        var uw = new RegExp("\\.".concat(ww, "\\-"), "g"),
          jw = new RegExp("\\--".concat(ww, "\\-"), "g"),
          pw = new RegExp("\\.".concat(Pw), "g");
        Dw = Dw.replace(uw, ".".concat(Uw, "-")).replace(jw, "--".concat(Uw, "-")).replace(pw, ".".concat(Fw))
      }
      return Dw
    }
    var PU = !1;

    function UU() {
      OP.autoAddCss && !PU && (! function(ww) {
        if (ww && Mw) {
          var Pw = dw.createElement("style");
          Pw.setAttribute("type", "text/css"), Pw.innerHTML = ww;
          for (var Uw = dw.head.childNodes, Fw = null, Dw = Uw.length - 1; Dw > -1; Dw--) {
            var uw = Uw[Dw],
              jw = (uw.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(jw) > -1 && (Fw = uw)
          }
          dw.head.insertBefore(Pw, Fw)
        }
      }(wU()), PU = !0)
    }
    var FU = {
        mixout: function() {
          return {
            dom: {
              css: wU,
              insertCss: UU
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              UU()
            },
            beforeI2svg: function() {
              UU()
            }
          }
        }
      },
      DU = lw || {};
    DU[EP] || (DU[EP] = {}), DU[EP].styles || (DU[EP].styles = {}), DU[EP].hooks || (DU[EP].hooks = {}), DU[EP].shims || (DU[EP].shims = []);
    var uU = DU[EP],
      jU = [],
      pU = function() {
        dw.removeEventListener("DOMContentLoaded", pU), oU = 1, jU.map((function(ww) {
          return ww()
        }))
      },
      oU = !1;

    function LU(ww) {
      var Pw = ww.tag,
        Uw = ww.attributes,
        Fw = void 0 === Uw ? {} : Uw,
        Dw = ww.children,
        uw = void 0 === Dw ? [] : Dw;
      return "string" === typeof ww ? XP(ww) : "<".concat(Pw, " ").concat(function(ww) {
        return Object.keys(ww || {}).reduce((function(Pw, Uw) {
          return Pw + "".concat(Uw, '="').concat(XP(ww[Uw]), '" ')
        }), "").trim()
      }(Fw), ">").concat(uw.map(LU).join(""), "</").concat(Pw, ">")
    }

    function KU(ww, Pw, Uw) {
      if (ww && ww[Pw] && ww[Pw][Uw]) return {
        prefix: Pw,
        iconName: Uw,
        icon: ww[Pw][Uw]
      }
    }
    Mw && ((oU = (dw.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(dw.readyState)) || dw.addEventListener("DOMContentLoaded", pU));
    var tU = function(ww, Pw, Uw, Fw) {
      var Dw, uw, jw, pw = Object.keys(ww),
        ow = pw.length,
        Lw = void 0 !== Fw ? function(ww, Pw) {
          return function(Uw, Fw, Dw, uw) {
            return ww.call(Pw, Uw, Fw, Dw, uw)
          }
        }(Pw, Fw) : Pw;
      for (void 0 === Uw ? (Dw = 1, jw = ww[pw[0]]) : (Dw = 0, jw = Uw); Dw < ow; Dw++) jw = Lw(jw, ww[uw = pw[Dw]], uw, ww);
      return jw
    };

    function eU(ww) {
      return 1 !== Kw(ww).length ? null : ww.codePointAt(0).toString(16)
    }

    function QU(ww) {
      return Object.keys(ww).reduce((function(Pw, Uw) {
        var Fw = ww[Uw];
        return !!Fw.icon ? Pw[Fw.iconName] = Fw.icon : Pw[Uw] = Fw, Pw
      }), {})
    }

    function hU(ww, Pw) {
      var Uw = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Fw = void 0 !== Uw && Uw,
        Dw = QU(Pw);
      "function" !== typeof uU.hooks.addPack || Fw ? uU.styles[ww] = ow(ow({}, uU.styles[ww] || {}), Dw) : uU.hooks.addPack(ww, QU(Pw)), "fas" === ww && hU("fa", Pw)
    }
    var EU = uU.styles,
      ZU = uU.shims,
      gU = Object.keys(zP),
      WU = gU.reduce((function(ww, Pw) {
        return ww[Pw] = Object.keys(zP[Pw]), ww
      }), {}),
      nU = null,
      sU = {},
      aU = {},
      AU = {},
      lU = {},
      dU = {};

    function HU(ww, Pw) {
      var Uw, Fw = Pw.split("-"),
        Dw = Fw[0],
        uw = Fw.slice(1).join("-");
      return Dw !== ww || "" === uw || (Uw = uw, ~vP.indexOf(Uw)) ? null : uw
    }
    var qU, MU = function() {
      var ww = function(ww) {
        return tU(EU, (function(Pw, Uw, Fw) {
          return Pw[Fw] = tU(Uw, ww, {}), Pw
        }), {})
      };
      sU = ww((function(ww, Pw, Uw) {
        (Pw[3] && (ww[Pw[3]] = Uw), Pw[2]) && Pw[2].filter((function(ww) {
          return "number" === typeof ww
        })).forEach((function(Pw) {
          ww[Pw.toString(16)] = Uw
        }));
        return ww
      })), aU = ww((function(ww, Pw, Uw) {
        (ww[Uw] = Uw, Pw[2]) && Pw[2].filter((function(ww) {
          return "string" === typeof ww
        })).forEach((function(Pw) {
          ww[Pw] = Uw
        }));
        return ww
      })), dU = ww((function(ww, Pw, Uw) {
        var Fw = Pw[2];
        return ww[Uw] = Uw, Fw.forEach((function(Pw) {
          ww[Pw] = Uw
        })), ww
      }));
      var Pw = "far" in EU || OP.autoFetchSvg,
        Uw = tU(ZU, (function(ww, Uw) {
          var Fw = Uw[0],
            Dw = Uw[1],
            uw = Uw[2];
          return "far" !== Dw || Pw || (Dw = "fas"), "string" === typeof Fw && (ww.names[Fw] = {
            prefix: Dw,
            iconName: uw
          }), "number" === typeof Fw && (ww.unicodes[Fw.toString(16)] = {
            prefix: Dw,
            iconName: uw
          }), ww
        }), {
          names: {},
          unicodes: {}
        });
      AU = Uw.names, lU = Uw.unicodes, nU = YU(OP.styleDefault, {
        family: OP.familyDefault
      })
    };

    function mU(ww, Pw) {
      return (sU[ww] || {})[Pw]
    }

    function fU(ww, Pw) {
      return (dU[ww] || {})[Pw]
    }

    function BU(ww) {
      return AU[ww] || {
        prefix: null,
        iconName: null
      }
    }

    function zU() {
      return nU
    }
    qU = function(ww) {
      nU = YU(ww.styleDefault, {
        family: OP.familyDefault
      })
    }, cP.push(qU), MU();

    function YU(ww) {
      var Pw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Uw = void 0 === Pw ? zw : Pw,
        Fw = MP[Uw][ww];
      if (Uw === Yw && !ww) return "fad";
      var Dw = fP[Uw][ww] || fP[Uw][Fw],
        uw = ww in uU.styles ? ww : null;
      return Dw || uw || null
    }

    function SU(ww) {
      return ww.sort().filter((function(ww, Pw, Uw) {
        return Uw.indexOf(ww) === Pw
      }))
    }
    var iU = tP.concat(PP);

    function kU(ww) {
      var Pw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Uw = void 0 !== Pw && Pw,
        Fw = null,
        Dw = SU(ww.filter((function(ww) {
          return iU.includes(ww)
        }))),
        uw = SU(ww.filter((function(ww) {
          return !iU.includes(ww)
        }))),
        jw = Lw(Dw.filter((function(ww) {
          return Fw = ww, !Bw.includes(ww)
        })), 1)[0],
        pw = void 0 === jw ? null : jw,
        Kw = function(ww) {
          var Pw = zw,
            Uw = gU.reduce((function(ww, Pw) {
              return ww[Pw] = "".concat(OP.cssPrefix, "-").concat(Pw), ww
            }), {});
          return bw.forEach((function(Fw) {
            (ww.includes(Uw[Fw]) || ww.some((function(ww) {
              return WU[Fw].includes(ww)
            }))) && (Pw = Fw)
          })), Pw
        }(Dw),
        tw = ow(ow({}, function(ww) {
          var Pw = [],
            Uw = null;
          return ww.forEach((function(ww) {
            var Fw = HU(OP.cssPrefix, ww);
            Fw ? Uw = Fw : ww && Pw.push(ww)
          })), {
            iconName: Uw,
            rest: Pw
          }
        }(uw)), {}, {
          prefix: YU(pw, {
            family: Kw
          })
        });
      return ow(ow(ow({}, tw), function(ww) {
        var Pw = ww.values,
          Uw = ww.family,
          Fw = ww.canonical,
          Dw = ww.givenPrefix,
          uw = void 0 === Dw ? "" : Dw,
          jw = ww.styles,
          pw = void 0 === jw ? {} : jw,
          ow = ww.config,
          Lw = void 0 === ow ? {} : ow,
          Kw = Uw === Yw,
          tw = Pw.includes("fa-duotone") || Pw.includes("fad"),
          ew = "duotone" === Lw.familyDefault,
          Qw = "fad" === Fw.prefix || "fa-duotone" === Fw.prefix;
        !Kw && (tw || ew || Qw) && (Fw.prefix = "fad");
        (Pw.includes("fa-brands") || Pw.includes("fab")) && (Fw.prefix = "fab");
        if (!Fw.prefix && xU.includes(Uw)) {
          if (Object.keys(pw).find((function(ww) {
              return GU.includes(ww)
            })) || Lw.autoFetchSvg) {
            var hw = wP.get(Uw).defaultShortPrefixId;
            Fw.prefix = hw, Fw.iconName = fU(Fw.prefix, Fw.iconName) || Fw.iconName
          }
        }
        "fa" !== Fw.prefix && "fa" !== uw || (Fw.prefix = zU() || "fas");
        return Fw
      }({
        values: ww,
        family: Kw,
        styles: EU,
        config: OP,
        canonical: tw,
        givenPrefix: Fw
      })), function(ww, Pw, Uw) {
        var Fw = Uw.prefix,
          Dw = Uw.iconName;
        if (ww || !Fw || !Dw) return {
          prefix: Fw,
          iconName: Dw
        };
        var uw = "fa" === Pw ? BU(Dw) : {},
          jw = fU(Fw, Dw);
        Dw = uw.iconName || jw || Dw, "far" !== (Fw = uw.prefix || Fw) || EU.far || !EU.fas || OP.autoFetchSvg || (Fw = "fas");
        return {
          prefix: Fw,
          iconName: Dw
        }
      }(Uw, Fw, tw))
    }
    var xU = bw.filter((function(ww) {
        return ww !== zw || ww !== Yw
      })),
      GU = Object.keys(KP).filter((function(ww) {
        return ww !== zw
      })).map((function(ww) {
        return Object.keys(KP[ww])
      })).flat();
    var vU = function() {
        return function(ww, Pw, Uw) {
          return Pw && Dw(ww.prototype, Pw), Uw && Dw(ww, Uw), Object.defineProperty(ww, "prototype", {
            writable: !1
          }), ww
        }((function ww() {
          ! function(ww, Pw) {
            if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
          }(this, ww), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ww = this, Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
            var Dw = Uw.reduce(this._pullDefinitions, {});
            Object.keys(Dw).forEach((function(Pw) {
              ww.definitions[Pw] = ow(ow({}, ww.definitions[Pw] || {}), Dw[Pw]), hU(Pw, Dw[Pw]);
              var Uw = zP[zw][Pw];
              Uw && hU(Uw, Dw[Pw]), MU()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ww, Pw) {
            var Uw = Pw.prefix && Pw.iconName && Pw.icon ? {
              0: Pw
            } : Pw;
            return Object.keys(Uw).map((function(Pw) {
              var Fw = Uw[Pw],
                Dw = Fw.prefix,
                uw = Fw.iconName,
                jw = Fw.icon,
                pw = jw[2];
              ww[Dw] || (ww[Dw] = {}), pw.length > 0 && pw.forEach((function(Pw) {
                "string" === typeof Pw && (ww[Dw][Pw] = jw)
              })), ww[Dw][uw] = jw
            })), ww
          }
        }])
      }(),
      CU = [],
      yU = {},
      RU = {},
      OU = Object.keys(RU);

    function cU(ww, Pw) {
      for (var Uw = arguments.length, Fw = new Array(Uw > 2 ? Uw - 2 : 0), Dw = 2; Dw < Uw; Dw++) Fw[Dw - 2] = arguments[Dw];
      return (yU[ww] || []).forEach((function(ww) {
        Pw = ww.apply(null, [Pw].concat(Fw))
      })), Pw
    }

    function TU(ww) {
      for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
      (yU[ww] || []).forEach((function(ww) {
        ww.apply(null, Uw)
      }))
    }

    function JU() {
      var ww = arguments[0],
        Pw = Array.prototype.slice.call(arguments, 1);
      return RU[ww] ? RU[ww].apply(null, Pw) : void 0
    }

    function VU(ww) {
      "fa" === ww.prefix && (ww.prefix = "fas");
      var Pw = ww.iconName,
        Uw = ww.prefix || zU();
      if (Pw) return Pw = fU(Uw, Pw) || Pw, KU(rU.definitions, Uw, Pw) || KU(uU.styles, Uw, Pw)
    }
    var rU = new vU,
      IU = {
        i2svg: function() {
          var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Mw ? (TU("beforeI2svg", ww), JU("pseudoElements2svg", ww), JU("i2svg", ww)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ww, Pw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Uw = Pw.autoReplaceSvgRoot;
          !1 === OP.autoReplaceSvg && (OP.autoReplaceSvg = !0), OP.observeMutations = !0, ww = function() {
            NU({
              autoReplaceSvgRoot: Uw
            }), TU("watch", Pw)
          }, Mw && (oU ? setTimeout(ww, 0) : jU.push(ww))
        }
      },
      XU = {
        noAuto: function() {
          OP.autoReplaceSvg = !1, OP.observeMutations = !1, TU("noAuto")
        },
        config: OP,
        dom: IU,
        parse: {
          icon: function(ww) {
            if (null === ww) return null;
            if ("object" === ew(ww) && ww.prefix && ww.iconName) return {
              prefix: ww.prefix,
              iconName: fU(ww.prefix, ww.iconName) || ww.iconName
            };
            if (Array.isArray(ww) && 2 === ww.length) {
              var Pw = 0 === ww[1].indexOf("fa-") ? ww[1].slice(3) : ww[1],
                Uw = YU(ww[0]);
              return {
                prefix: Uw,
                iconName: fU(Uw, Pw) || Pw
              }
            }
            if ("string" === typeof ww && (ww.indexOf("".concat(OP.cssPrefix, "-")) > -1 || ww.match(SP))) {
              var Fw = kU(ww.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Fw.prefix || zU(),
                iconName: fU(Fw.prefix, Fw.iconName) || Fw.iconName
              }
            }
            if ("string" === typeof ww) {
              var Dw = zU();
              return {
                prefix: Dw,
                iconName: fU(Dw, ww) || ww
              }
            }
          }
        },
        library: rU,
        findIconDefinition: VU,
        toHtml: LU
      },
      NU = function() {
        var ww = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Pw = void 0 === ww ? dw : ww;
        (Object.keys(uU.styles).length > 0 || OP.autoFetchSvg) && Mw && OP.autoReplaceSvg && XU.dom.i2svg({
          node: Pw
        })
      };

    function bU(ww, Pw) {
      return Object.defineProperty(ww, "abstract", {
        get: Pw
      }), Object.defineProperty(ww, "html", {
        get: function() {
          return ww.abstract.map((function(ww) {
            return LU(ww)
          }))
        }
      }), Object.defineProperty(ww, "node", {
        get: function() {
          if (Mw) {
            var Pw = dw.createElement("div");
            return Pw.innerHTML = ww.html, Pw.children
          }
        }
      }), ww
    }

    function wF(ww) {
      var Pw = ww.icons,
        Uw = Pw.main,
        Fw = Pw.mask,
        Dw = ww.prefix,
        uw = ww.iconName,
        jw = ww.transform,
        pw = ww.symbol,
        Lw = ww.maskId,
        Kw = ww.extra,
        tw = ww.watchable,
        ew = void 0 !== tw && tw,
        Qw = Fw.found ? Fw : Uw,
        hw = Qw.width,
        Ew = Qw.height,
        Zw = [OP.replacementClass, uw ? "".concat(OP.cssPrefix, "-").concat(uw) : ""].filter((function(ww) {
          return -1 === Kw.classes.indexOf(ww)
        })).filter((function(ww) {
          return "" !== ww || !!ww
        })).concat(Kw.classes).join(" "),
        gw = {
          children: [],
          attributes: ow(ow({}, Kw.attributes), {}, {
            "data-prefix": Dw,
            "data-icon": uw,
            class: Zw,
            role: Kw.attributes.role || "img",
            viewBox: "0 0 ".concat(hw, " ").concat(Ew)
          })
        };
      (function(ww) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Pw) {
          return Pw in ww
        }))
      })(Kw.attributes) || Kw.attributes["aria-hidden"] || (gw.attributes["aria-hidden"] = "true"), ew && (gw.attributes[gP] = "");
      var Ww = ow(ow({}, gw), {}, {
          prefix: Dw,
          iconName: uw,
          main: Uw,
          mask: Fw,
          maskId: Lw,
          transform: jw,
          symbol: pw,
          styles: ow({}, Kw.styles)
        }),
        nw = Fw.found && Uw.found ? JU("generateAbstractMask", Ww) || {
          children: [],
          attributes: {}
        } : JU("generateAbstractIcon", Ww) || {
          children: [],
          attributes: {}
        },
        sw = nw.children,
        aw = nw.attributes;
      return Ww.children = sw, Ww.attributes = aw, pw ? function(ww) {
        var Pw = ww.prefix,
          Uw = ww.iconName,
          Fw = ww.children,
          Dw = ww.attributes,
          uw = ww.symbol,
          jw = !0 === uw ? "".concat(Pw, "-").concat(OP.cssPrefix, "-").concat(Uw) : uw;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: ow(ow({}, Dw), {}, {
              id: jw
            }),
            children: Fw
          }]
        }]
      }(Ww) : function(ww) {
        var Pw = ww.children,
          Uw = ww.main,
          Fw = ww.mask,
          Dw = ww.attributes,
          uw = ww.styles,
          jw = ww.transform;
        if (bP(jw) && Uw.found && !Fw.found) {
          var pw = {
            x: Uw.width / Uw.height / 2,
            y: .5
          };
          Dw.style = NP(ow(ow({}, uw), {}, {
            "transform-origin": "".concat(pw.x + jw.x / 16, "em ").concat(pw.y + jw.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Dw,
          children: Pw
        }]
      }(Ww)
    }

    function PF(ww) {
      var Pw = ww.content,
        Uw = ww.width,
        Fw = ww.height,
        Dw = ww.transform,
        uw = ww.extra,
        jw = ww.watchable,
        pw = void 0 !== jw && jw,
        Lw = ow(ow({}, uw.attributes), {}, {
          class: uw.classes.join(" ")
        });
      pw && (Lw[gP] = "");
      var Kw = ow({}, uw.styles);
      bP(Dw) && (Kw.transform = function(ww) {
        var Pw = ww.transform,
          Uw = ww.width,
          Fw = void 0 === Uw ? 16 : Uw,
          Dw = ww.height,
          uw = void 0 === Dw ? 16 : Dw,
          jw = ww.startCentered,
          pw = void 0 !== jw && jw,
          ow = "";
        return ow += pw && mw ? "translate(".concat(Pw.x / TP - Fw / 2, "em, ").concat(Pw.y / TP - uw / 2, "em) ") : pw ? "translate(calc(-50% + ".concat(Pw.x / TP, "em), calc(-50% + ").concat(Pw.y / TP, "em)) ") : "translate(".concat(Pw.x / TP, "em, ").concat(Pw.y / TP, "em) "), ow += "scale(".concat(Pw.size / TP * (Pw.flipX ? -1 : 1), ", ").concat(Pw.size / TP * (Pw.flipY ? -1 : 1), ") "), ow + "rotate(".concat(Pw.rotate, "deg) ")
      }({
        transform: Dw,
        startCentered: !0,
        width: Uw,
        height: Fw
      }), Kw["-webkit-transform"] = Kw.transform);
      var tw = NP(Kw);
      tw.length > 0 && (Lw.style = tw);
      var ew = [];
      return ew.push({
        tag: "span",
        attributes: Lw,
        children: [Pw]
      }), ew
    }
    var UF = uU.styles;

    function FF(ww) {
      var Pw = ww[0],
        Uw = ww[1],
        Fw = Lw(ww.slice(4), 1)[0];
      return {
        found: !0,
        width: Pw,
        height: Uw,
        icon: Array.isArray(Fw) ? {
          tag: "g",
          attributes: {
            class: "".concat(OP.cssPrefix, "-").concat(GP.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(OP.cssPrefix, "-").concat(GP.SECONDARY),
              fill: "currentColor",
              d: Fw[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(OP.cssPrefix, "-").concat(GP.PRIMARY),
              fill: "currentColor",
              d: Fw[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Fw
          }
        }
      }
    }
    var DF = {
      found: !1,
      width: 512,
      height: 512
    };

    function uF(ww, Pw) {
      var Uw = Pw;
      return "fa" === Pw && null !== OP.styleDefault && (Pw = zU()), new Promise((function(Fw, Dw) {
        if ("fa" === Uw) {
          var uw = BU(ww) || {};
          ww = uw.iconName || ww, Pw = uw.prefix || Pw
        }
        if (ww && Pw && UF[Pw] && UF[Pw][ww]) return Fw(FF(UF[Pw][ww]));
        ! function(ww, Pw) {
          dP || OP.showMissingIcons || !ww || console.error('Icon with name "'.concat(ww, '" and prefix "').concat(Pw, '" is missing.'))
        }(ww, Pw), Fw(ow(ow({}, DF), {}, {
          icon: OP.showMissingIcons && ww && JU("missingIconAbstract") || {}
        }))
      }))
    }
    var jF = function() {},
      pF = OP.measurePerformance && qw && qw.mark && qw.measure ? qw : {
        mark: jF,
        measure: jF
      },
      oF = 'FA "7.2.0"',
      LF = function(ww) {
        pF.mark("".concat(oF, " ").concat(ww, " ends")), pF.measure("".concat(oF, " ").concat(ww), "".concat(oF, " ").concat(ww, " begins"), "".concat(oF, " ").concat(ww, " ends"))
      },
      KF = function(ww) {
        return pF.mark("".concat(oF, " ").concat(ww, " begins")),
          function() {
            return LF(ww)
          }
      },
      tF = function() {};

    function eF(ww) {
      return "string" === typeof(ww.getAttribute ? ww.getAttribute(gP) : null)
    }

    function QF(ww) {
      return dw.createElementNS("http://www.w3.org/2000/svg", ww)
    }

    function hF(ww) {
      return dw.createElement(ww)
    }

    function EF(ww) {
      var Pw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Uw = void 0 === Pw ? "svg" === ww.tag ? QF : hF : Pw;
      if ("string" === typeof ww) return dw.createTextNode(ww);
      var Fw = Uw(ww.tag);
      return Object.keys(ww.attributes || []).forEach((function(Pw) {
        Fw.setAttribute(Pw, ww.attributes[Pw])
      })), (ww.children || []).forEach((function(ww) {
        Fw.appendChild(EF(ww, {
          ceFn: Uw
        }))
      })), Fw
    }
    var ZF = {
      replace: function(ww) {
        var Pw = ww[0];
        if (Pw.parentNode)
          if (ww[1].forEach((function(ww) {
              Pw.parentNode.insertBefore(EF(ww), Pw)
            })), null === Pw.getAttribute(gP) && OP.keepOriginalSource) {
            var Uw = dw.createComment(function(ww) {
              var Pw = " ".concat(ww.outerHTML, " ");
              return "".concat(Pw, "Font Awesome fontawesome.com ")
            }(Pw));
            Pw.parentNode.replaceChild(Uw, Pw)
          } else Pw.remove()
      },
      nest: function(ww) {
        var Pw = ww[0],
          Uw = ww[1];
        if (~IP(Pw).indexOf(OP.replacementClass)) return ZF.replace(ww);
        var Fw = new RegExp("".concat(OP.cssPrefix, "-.*"));
        if (delete Uw[0].attributes.id, Uw[0].attributes.class) {
          var Dw = Uw[0].attributes.class.split(" ").reduce((function(ww, Pw) {
            return Pw === OP.replacementClass || Pw.match(Fw) ? ww.toSvg.push(Pw) : ww.toNode.push(Pw), ww
          }), {
            toNode: [],
            toSvg: []
          });
          Uw[0].attributes.class = Dw.toSvg.join(" "), 0 === Dw.toNode.length ? Pw.removeAttribute("class") : Pw.setAttribute("class", Dw.toNode.join(" "))
        }
        var uw = Uw.map((function(ww) {
          return LU(ww)
        })).join("\n");
        Pw.setAttribute(gP, ""), Pw.innerHTML = uw
      }
    };

    function gF(ww) {
      ww()
    }

    function WF(ww, Pw) {
      var Uw = "function" === typeof Pw ? Pw : tF;
      if (0 === ww.length) Uw();
      else {
        var Fw = gF;
        "async" === OP.mutateApproach && (Fw = lw.requestAnimationFrame || gF), Fw((function() {
          var Pw = !0 === OP.autoReplaceSvg ? ZF.replace : ZF[OP.autoReplaceSvg] || ZF.replace,
            Fw = KF("mutate");
          ww.map(Pw), Fw(), Uw()
        }))
      }
    }
    var nF = !1;

    function sF() {
      nF = !0
    }

    function aF() {
      nF = !1
    }
    var AF = null;

    function lF(ww) {
      if (Hw && OP.observeMutations) {
        var Pw = ww.treeCallback,
          Uw = void 0 === Pw ? tF : Pw,
          Fw = ww.nodeCallback,
          Dw = void 0 === Fw ? tF : Fw,
          uw = ww.pseudoElementsCallback,
          jw = void 0 === uw ? tF : uw,
          pw = ww.observeMutationsRoot,
          ow = void 0 === pw ? dw : pw;
        AF = new Hw((function(ww) {
          if (!nF) {
            var Pw = zU();
            rP(ww).forEach((function(ww) {
              if ("childList" === ww.type && ww.addedNodes.length > 0 && !eF(ww.addedNodes[0]) && (OP.searchPseudoElements && jw(ww.target), Uw(ww.target)), "attributes" === ww.type && ww.target.parentNode && OP.searchPseudoElements && jw([ww.target], !0), "attributes" === ww.type && eF(ww.target) && ~xP.indexOf(ww.attributeName))
                if ("class" === ww.attributeName && function(ww) {
                    var Pw = ww.getAttribute ? ww.getAttribute(nP) : null,
                      Uw = ww.getAttribute ? ww.getAttribute(sP) : null;
                    return Pw && Uw
                  }(ww.target)) {
                  var Fw = kU(IP(ww.target)),
                    uw = Fw.prefix,
                    pw = Fw.iconName;
                  ww.target.setAttribute(nP, uw || Pw), pw && ww.target.setAttribute(sP, pw)
                } else(ow = ww.target) && ow.classList && ow.classList.contains && ow.classList.contains(OP.replacementClass) && Dw(ww.target);
              var ow
            }))
          }
        })), Mw && AF.observe(ow, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function dF(ww) {
      var Pw, Uw, Fw = ww.getAttribute("data-prefix"),
        Dw = ww.getAttribute("data-icon"),
        uw = void 0 !== ww.innerText ? ww.innerText.trim() : "",
        jw = kU(IP(ww));
      return jw.prefix || (jw.prefix = zU()), Fw && Dw && (jw.prefix = Fw, jw.iconName = Dw), jw.iconName && jw.prefix || (jw.prefix && uw.length > 0 && (jw.iconName = (Pw = jw.prefix, Uw = ww.innerText, (aU[Pw] || {})[Uw] || mU(jw.prefix, eU(ww.innerText)))), !jw.iconName && OP.autoFetchSvg && ww.firstChild && ww.firstChild.nodeType === Node.TEXT_NODE && (jw.iconName = ww.firstChild.data)), jw
    }

    function HF(ww) {
      var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Uw = dF(ww),
        Fw = Uw.iconName,
        Dw = Uw.prefix,
        uw = Uw.rest,
        jw = function(ww) {
          return rP(ww.attributes).reduce((function(ww, Pw) {
            return "class" !== ww.name && "style" !== ww.name && (ww[Pw.name] = Pw.value), ww
          }), {})
        }(ww),
        pw = cU("parseNodeAttributes", {}, ww),
        Lw = Pw.styleParser ? function(ww) {
          var Pw = ww.getAttribute("style"),
            Uw = [];
          return Pw && (Uw = Pw.split(";").reduce((function(ww, Pw) {
            var Uw = Pw.split(":"),
              Fw = Uw[0],
              Dw = Uw.slice(1);
            return Fw && Dw.length > 0 && (ww[Fw] = Dw.join(":").trim()), ww
          }), {})), Uw
        }(ww) : [];
      return ow({
        iconName: Fw,
        prefix: Dw,
        transform: JP,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: uw,
          styles: Lw,
          attributes: jw
        }
      }, pw)
    }
    var qF = uU.styles;

    function MF(ww) {
      var Pw = "nest" === OP.autoReplaceSvg ? HF(ww, {
        styleParser: !1
      }) : HF(ww);
      return ~Pw.extra.classes.indexOf(iP) ? JU("generateLayersText", ww, Pw) : JU("generateSvgReplacementMutation", ww, Pw)
    }

    function mF(ww) {
      var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Mw) return Promise.resolve();
      var Uw = dw.documentElement.classList,
        Fw = function(ww) {
          return Uw.add("".concat(aP, "-").concat(ww))
        },
        Dw = function(ww) {
          return Uw.remove("".concat(aP, "-").concat(ww))
        },
        uw = OP.autoFetchSvg ? [].concat(Kw(PP), Kw(tP)) : Bw.concat(Object.keys(qF));
      uw.includes("fa") || uw.push("fa");
      var jw = [".".concat(iP, ":not([").concat(gP, "])")].concat(uw.map((function(ww) {
        return ".".concat(ww, ":not([").concat(gP, "])")
      }))).join(", ");
      if (0 === jw.length) return Promise.resolve();
      var pw = [];
      try {
        pw = rP(ww.querySelectorAll(jw))
      } catch (tw) {}
      if (!(pw.length > 0)) return Promise.resolve();
      Fw("pending"), Dw("complete");
      var ow = KF("onTree"),
        Lw = pw.reduce((function(ww, Pw) {
          try {
            var Uw = MF(Pw);
            Uw && ww.push(Uw)
          } catch (tw) {
            dP || "MissingIcon" === tw.name && console.error(tw)
          }
          return ww
        }), []);
      return new Promise((function(ww, Uw) {
        Promise.all(Lw).then((function(Uw) {
          WF(Uw, (function() {
            Fw("active"), Fw("complete"), Dw("pending"), "function" === typeof Pw && Pw(), ow(), ww()
          }))
        })).catch((function(ww) {
          ow(), Uw(ww)
        }))
      }))
    }

    function fF(ww) {
      var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      MF(ww).then((function(ww) {
        ww && WF([ww], Pw)
      }))
    }
    var BF = function(ww) {
        var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Uw = Pw.transform,
          Fw = void 0 === Uw ? JP : Uw,
          Dw = Pw.symbol,
          uw = void 0 !== Dw && Dw,
          jw = Pw.mask,
          pw = void 0 === jw ? null : jw,
          Lw = Pw.maskId,
          Kw = void 0 === Lw ? null : Lw,
          tw = Pw.classes,
          ew = void 0 === tw ? [] : tw,
          Qw = Pw.attributes,
          hw = void 0 === Qw ? {} : Qw,
          Ew = Pw.styles,
          Zw = void 0 === Ew ? {} : Ew;
        if (ww) {
          var gw = ww.prefix,
            Ww = ww.iconName,
            nw = ww.icon;
          return bU(ow({
            type: "icon"
          }, ww), (function() {
            return TU("beforeDOMElementCreation", {
              iconDefinition: ww,
              params: Pw
            }), wF({
              icons: {
                main: FF(nw),
                mask: pw ? FF(pw.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: gw,
              iconName: Ww,
              transform: ow(ow({}, JP), Fw),
              symbol: uw,
              maskId: Kw,
              extra: {
                attributes: hw,
                styles: Zw,
                classes: ew
              }
            })
          }))
        }
      },
      zF = {
        mixout: function() {
          return {
            icon: (ww = BF, function(Pw) {
              var Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Fw = (Pw || {}).icon ? Pw : VU(Pw || {}),
                Dw = Uw.mask;
              return Dw && (Dw = (Dw || {}).icon ? Dw : VU(Dw || {})), ww(Fw, ow(ow({}, Uw), {}, {
                mask: Dw
              }))
            })
          };
          var ww
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ww) {
              return ww.treeCallback = mF, ww.nodeCallback = fF, ww
            }
          }
        },
        provides: function(ww) {
          ww.i2svg = function(ww) {
            var Pw = ww.node,
              Uw = void 0 === Pw ? dw : Pw,
              Fw = ww.callback;
            return mF(Uw, void 0 === Fw ? function() {} : Fw)
          }, ww.generateSvgReplacementMutation = function(ww, Pw) {
            var Uw = Pw.iconName,
              Fw = Pw.prefix,
              Dw = Pw.transform,
              uw = Pw.symbol,
              jw = Pw.mask,
              pw = Pw.maskId,
              ow = Pw.extra;
            return new Promise((function(Pw, Kw) {
              Promise.all([uF(Uw, Fw), jw.iconName ? uF(jw.iconName, jw.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(jw) {
                var Kw = Lw(jw, 2),
                  tw = Kw[0],
                  ew = Kw[1];
                Pw([ww, wF({
                  icons: {
                    main: tw,
                    mask: ew
                  },
                  prefix: Fw,
                  iconName: Uw,
                  transform: Dw,
                  symbol: uw,
                  maskId: pw,
                  extra: ow,
                  watchable: !0
                })])
              })).catch(Kw)
            }))
          }, ww.generateAbstractIcon = function(ww) {
            var Pw, Uw = ww.children,
              Fw = ww.attributes,
              Dw = ww.main,
              uw = ww.transform,
              jw = NP(ww.styles);
            return jw.length > 0 && (Fw.style = jw), bP(uw) && (Pw = JU("generateAbstractTransformGrouping", {
              main: Dw,
              transform: uw,
              containerWidth: Dw.width,
              iconWidth: Dw.width
            })), Uw.push(Pw || Dw.icon), {
              children: Uw,
              attributes: Fw
            }
          }
        }
      },
      YF = {
        mixout: function() {
          return {
            layer: function(ww) {
              var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Uw = Pw.classes,
                Fw = void 0 === Uw ? [] : Uw;
              return bU({
                type: "layer"
              }, (function() {
                TU("beforeDOMElementCreation", {
                  assembler: ww,
                  params: Pw
                });
                var Uw = [];
                return ww((function(ww) {
                  Array.isArray(ww) ? ww.map((function(ww) {
                    Uw = Uw.concat(ww.abstract)
                  })) : Uw = Uw.concat(ww.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(OP.cssPrefix, "-layers")].concat(Kw(Fw)).join(" ")
                  },
                  children: Uw
                }]
              }))
            }
          }
        }
      },
      SF = {
        mixout: function() {
          return {
            counter: function(ww) {
              var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Uw = Pw.title,
                Fw = void 0 === Uw ? null : Uw,
                Dw = Pw.classes,
                uw = void 0 === Dw ? [] : Dw,
                jw = Pw.attributes,
                pw = void 0 === jw ? {} : jw,
                Lw = Pw.styles,
                tw = void 0 === Lw ? {} : Lw;
              return bU({
                type: "counter",
                content: ww
              }, (function() {
                return TU("beforeDOMElementCreation", {
                    content: ww,
                    params: Pw
                  }),
                  function(ww) {
                    var Pw = ww.content,
                      Uw = ww.extra,
                      Fw = ow(ow({}, Uw.attributes), {}, {
                        class: Uw.classes.join(" ")
                      }),
                      Dw = NP(Uw.styles);
                    Dw.length > 0 && (Fw.style = Dw);
                    var uw = [];
                    return uw.push({
                      tag: "span",
                      attributes: Fw,
                      children: [Pw]
                    }), uw
                  }({
                    content: ww.toString(),
                    title: Fw,
                    extra: {
                      attributes: pw,
                      styles: tw,
                      classes: ["".concat(OP.cssPrefix, "-layers-counter")].concat(Kw(uw))
                    }
                  })
              }))
            }
          }
        }
      },
      iF = {
        mixout: function() {
          return {
            text: function(ww) {
              var Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Uw = Pw.transform,
                Fw = void 0 === Uw ? JP : Uw,
                Dw = Pw.classes,
                uw = void 0 === Dw ? [] : Dw,
                jw = Pw.attributes,
                pw = void 0 === jw ? {} : jw,
                Lw = Pw.styles,
                tw = void 0 === Lw ? {} : Lw;
              return bU({
                type: "text",
                content: ww
              }, (function() {
                return TU("beforeDOMElementCreation", {
                  content: ww,
                  params: Pw
                }), PF({
                  content: ww,
                  transform: ow(ow({}, JP), Fw),
                  extra: {
                    attributes: pw,
                    styles: tw,
                    classes: ["".concat(OP.cssPrefix, "-layers-text")].concat(Kw(uw))
                  }
                })
              }))
            }
          }
        },
        provides: function(ww) {
          ww.generateLayersText = function(ww, Pw) {
            var Uw = Pw.transform,
              Fw = Pw.extra,
              Dw = null,
              uw = null;
            if (mw) {
              var jw = parseInt(getComputedStyle(ww).fontSize, 10),
                pw = ww.getBoundingClientRect();
              Dw = pw.width / jw, uw = pw.height / jw
            }
            return Promise.resolve([ww, PF({
              content: ww.innerHTML,
              width: Dw,
              height: uw,
              transform: Uw,
              extra: Fw,
              watchable: !0
            })])
          }
        }
      },
      kF = new RegExp('"', "ug"),
      xF = [1105920, 1112319],
      GF = ow(ow(ow(ow({}, {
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
      vF = Object.keys(GF).reduce((function(ww, Pw) {
        return ww[Pw.toLowerCase()] = GF[Pw], ww
      }), {}),
      CF = Object.keys(vF).reduce((function(ww, Pw) {
        var Uw = vF[Pw];
        return ww[Pw] = Uw[900] || Kw(Object.entries(Uw))[0][1], ww
      }), {});

    function yF(ww, Pw) {
      var Uw = "".concat("data-fa-pseudo-element-pending").concat(Pw.replace(":", "-"));
      return new Promise((function(Fw, Dw) {
        if (null !== ww.getAttribute(Uw)) return Fw();
        var uw = rP(ww.children).filter((function(ww) {
            return ww.getAttribute(WP) === Pw
          }))[0],
          jw = lw.getComputedStyle(ww, Pw),
          pw = jw.getPropertyValue("font-family"),
          Lw = pw.match(kP),
          tw = jw.getPropertyValue("font-weight"),
          ew = jw.getPropertyValue("content");
        if (uw && !Lw) return ww.removeChild(uw), Fw();
        if (Lw && "none" !== ew && "" !== ew) {
          var Qw = jw.getPropertyValue("content"),
            hw = function(ww, Pw) {
              var Uw = ww.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Fw = parseInt(Pw),
                Dw = isNaN(Fw) ? "normal" : Fw;
              return (vF[Uw] || {})[Dw] || CF[Uw]
            }(pw, tw),
            Ew = function(ww) {
              return eU(Kw(ww.replace(kF, ""))[0] || "")
            }(Qw),
            Zw = Lw[0].startsWith("FontAwesome"),
            gw = function(ww) {
              var Pw = ww.getPropertyValue("font-feature-settings").includes("ss01"),
                Uw = ww.getPropertyValue("content").replace(kF, ""),
                Fw = Uw.codePointAt(0),
                Dw = Fw >= xF[0] && Fw <= xF[1],
                uw = 2 === Uw.length && Uw[0] === Uw[1];
              return Dw || uw || Pw
            }(jw),
            Ww = mU(hw, Ew),
            nw = Ww;
          if (Zw) {
            var sw = function(ww) {
              var Pw = lU[ww],
                Uw = mU("fas", ww);
              return Pw || (Uw ? {
                prefix: "fas",
                iconName: Uw
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Ew);
            sw.iconName && sw.prefix && (Ww = sw.iconName, hw = sw.prefix)
          }
          if (!Ww || gw || uw && uw.getAttribute(nP) === hw && uw.getAttribute(sP) === nw) Fw();
          else {
            ww.setAttribute(Uw, nw), uw && ww.removeChild(uw);
            var aw = {
                iconName: null,
                prefix: null,
                transform: JP,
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
              Aw = aw.extra;
            Aw.attributes[WP] = Pw, uF(Ww, hw).then((function(Dw) {
              var uw = wF(ow(ow({}, aw), {}, {
                  icons: {
                    main: Dw,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: hw,
                  iconName: nw,
                  extra: Aw,
                  watchable: !0
                })),
                jw = dw.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Pw ? ww.insertBefore(jw, ww.firstChild) : ww.appendChild(jw), jw.outerHTML = uw.map((function(ww) {
                return LU(ww)
              })).join("\n"), ww.removeAttribute(Uw), Fw()
            })).catch(Dw)
          }
        } else Fw()
      }))
    }

    function RF(ww) {
      return Promise.all([yF(ww, "::before"), yF(ww, "::after")])
    }

    function OF(ww) {
      return ww.parentNode !== document.head && !~AP.indexOf(ww.tagName.toUpperCase()) && !ww.getAttribute(WP) && (!ww.parentNode || "svg" !== ww.parentNode.tagName)
    }
    var cF = function(ww) {
        return !!ww && lP.some((function(Pw) {
          return ww.includes(Pw)
        }))
      },
      TF = function(ww) {
        if (!ww) return [];
        var Pw = new Set,
          Uw = ww.split(/,(?![^()]*\))/).map((function(ww) {
            return ww.trim()
          }));
        Uw = Uw.flatMap((function(ww) {
          return ww.includes("(") ? ww : ww.split(",").map((function(ww) {
            return ww.trim()
          }))
        }));
        var Fw, Dw = uw(Uw);
        try {
          for (Dw.s(); !(Fw = Dw.n()).done;) {
            var jw = Fw.value;
            if (cF(jw)) {
              var pw = lP.reduce((function(ww, Pw) {
                return ww.replace(Pw, "")
              }), jw);
              "" !== pw && "*" !== pw && Pw.add(pw)
            }
          }
        } catch (ow) {
          Dw.e(ow)
        } finally {
          Dw.f()
        }
        return Pw
      };

    function JF(ww) {
      if (Mw) {
        var Pw;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Pw = ww;
        else if (OP.searchPseudoElementsFullScan) Pw = ww.querySelectorAll("*");
        else {
          var Uw, Fw = new Set,
            Dw = uw(document.styleSheets);
          try {
            for (Dw.s(); !(Uw = Dw.n()).done;) {
              var jw = Uw.value;
              try {
                var pw, ow = uw(jw.cssRules);
                try {
                  for (ow.s(); !(pw = ow.n()).done;) {
                    var Lw, Kw = pw.value,
                      tw = uw(TF(Kw.selectorText));
                    try {
                      for (tw.s(); !(Lw = tw.n()).done;) {
                        var ew = Lw.value;
                        Fw.add(ew)
                      }
                    } catch (hw) {
                      tw.e(hw)
                    } finally {
                      tw.f()
                    }
                  }
                } catch (hw) {
                  ow.e(hw)
                } finally {
                  ow.f()
                }
              } catch (Ew) {
                OP.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(jw.href, " (").concat(Ew.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (hw) {
            Dw.e(hw)
          } finally {
            Dw.f()
          }
          if (!Fw.size) return;
          var Qw = Array.from(Fw).join(", ");
          try {
            Pw = ww.querySelectorAll(Qw)
          } catch (Zw) {}
        }
        return new Promise((function(ww, Uw) {
          var Fw = rP(Pw).filter(OF).map(RF),
            Dw = KF("searchPseudoElements");
          sF(), Promise.all(Fw).then((function() {
            Dw(), aF(), ww()
          })).catch((function() {
            Dw(), aF(), Uw()
          }))
        }))
      }
    }
    var VF = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ww) {
              return ww.pseudoElementsCallback = JF, ww
            }
          }
        },
        provides: function(ww) {
          ww.pseudoElements2svg = function(ww) {
            var Pw = ww.node,
              Uw = void 0 === Pw ? dw : Pw;
            OP.searchPseudoElements && JF(Uw)
          }
        }
      },
      rF = !1,
      IF = function(ww) {
        return ww.toLowerCase().split(" ").reduce((function(ww, Pw) {
          var Uw = Pw.toLowerCase().split("-"),
            Fw = Uw[0],
            Dw = Uw.slice(1).join("-");
          if (Fw && "h" === Dw) return ww.flipX = !0, ww;
          if (Fw && "v" === Dw) return ww.flipY = !0, ww;
          if (Dw = parseFloat(Dw), isNaN(Dw)) return ww;
          switch (Fw) {
            case "grow":
              ww.size = ww.size + Dw;
              break;
            case "shrink":
              ww.size = ww.size - Dw;
              break;
            case "left":
              ww.x = ww.x - Dw;
              break;
            case "right":
              ww.x = ww.x + Dw;
              break;
            case "up":
              ww.y = ww.y - Dw;
              break;
            case "down":
              ww.y = ww.y + Dw;
              break;
            case "rotate":
              ww.rotate = ww.rotate + Dw
          }
          return ww
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      XF = {
        mixout: function() {
          return {
            parse: {
              transform: function(ww) {
                return IF(ww)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ww, Pw) {
              var Uw = Pw.getAttribute("data-fa-transform");
              return Uw && (ww.transform = IF(Uw)), ww
            }
          }
        },
        provides: function(ww) {
          ww.generateAbstractTransformGrouping = function(ww) {
            var Pw = ww.main,
              Uw = ww.transform,
              Fw = ww.containerWidth,
              Dw = ww.iconWidth,
              uw = {
                transform: "translate(".concat(Fw / 2, " 256)")
              },
              jw = "translate(".concat(32 * Uw.x, ", ").concat(32 * Uw.y, ") "),
              pw = "scale(".concat(Uw.size / 16 * (Uw.flipX ? -1 : 1), ", ").concat(Uw.size / 16 * (Uw.flipY ? -1 : 1), ") "),
              Lw = "rotate(".concat(Uw.rotate, " 0 0)"),
              Kw = {
                outer: uw,
                inner: {
                  transform: "".concat(jw, " ").concat(pw, " ").concat(Lw)
                },
                path: {
                  transform: "translate(".concat(Dw / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: ow({}, Kw.outer),
              children: [{
                tag: "g",
                attributes: ow({}, Kw.inner),
                children: [{
                  tag: Pw.icon.tag,
                  children: Pw.icon.children,
                  attributes: ow(ow({}, Pw.icon.attributes), Kw.path)
                }]
              }]
            }
          }
        }
      },
      NF = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function bF(ww) {
      var Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ww.attributes && (ww.attributes.fill || Pw) && (ww.attributes.fill = "black"), ww
    }
    var wD = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ww, Pw) {
              var Uw = Pw.getAttribute("data-fa-mask"),
                Fw = Uw ? kU(Uw.split(" ").map((function(ww) {
                  return ww.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Fw.prefix || (Fw.prefix = zU()), ww.mask = Fw, ww.maskId = Pw.getAttribute("data-fa-mask-id"), ww
            }
          }
        },
        provides: function(ww) {
          ww.generateAbstractMask = function(ww) {
            var Pw, Uw = ww.children,
              Fw = ww.attributes,
              Dw = ww.main,
              uw = ww.mask,
              jw = ww.maskId,
              pw = ww.transform,
              Lw = Dw.width,
              Kw = Dw.icon,
              tw = uw.width,
              ew = uw.icon,
              Qw = function(ww) {
                var Pw = ww.transform,
                  Uw = ww.containerWidth,
                  Fw = ww.iconWidth,
                  Dw = {
                    transform: "translate(".concat(Uw / 2, " 256)")
                  },
                  uw = "translate(".concat(32 * Pw.x, ", ").concat(32 * Pw.y, ") "),
                  jw = "scale(".concat(Pw.size / 16 * (Pw.flipX ? -1 : 1), ", ").concat(Pw.size / 16 * (Pw.flipY ? -1 : 1), ") "),
                  pw = "rotate(".concat(Pw.rotate, " 0 0)");
                return {
                  outer: Dw,
                  inner: {
                    transform: "".concat(uw, " ").concat(jw, " ").concat(pw)
                  },
                  path: {
                    transform: "translate(".concat(Fw / 2 * -1, " -256)")
                  }
                }
              }({
                transform: pw,
                containerWidth: tw,
                iconWidth: Lw
              }),
              hw = {
                tag: "rect",
                attributes: ow(ow({}, NF), {}, {
                  fill: "white"
                })
              },
              Ew = Kw.children ? {
                children: Kw.children.map(bF)
              } : {},
              Zw = {
                tag: "g",
                attributes: ow({}, Qw.inner),
                children: [bF(ow({
                  tag: Kw.tag,
                  attributes: ow(ow({}, Kw.attributes), Qw.path)
                }, Ew))]
              },
              gw = {
                tag: "g",
                attributes: ow({}, Qw.outer),
                children: [Zw]
              },
              Ww = "mask-".concat(jw || VP()),
              nw = "clip-".concat(jw || VP()),
              sw = {
                tag: "mask",
                attributes: ow(ow({}, NF), {}, {
                  id: Ww,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [hw, gw]
              },
              aw = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: nw
                  },
                  children: (Pw = ew, "g" === Pw.tag ? Pw.children : [Pw])
                }, sw]
              };
            return Uw.push(aw, {
              tag: "rect",
              attributes: ow({
                fill: "currentColor",
                "clip-path": "url(#".concat(nw, ")"),
                mask: "url(#".concat(Ww, ")")
              }, NF)
            }), {
              children: Uw,
              attributes: Fw
            }
          }
        }
      },
      PD = {
        provides: function(ww) {
          var Pw = !1;
          lw.matchMedia && (Pw = lw.matchMedia("(prefers-reduced-motion: reduce)").matches), ww.missingIconAbstract = function() {
            var ww = [],
              Uw = {
                fill: "currentColor"
              },
              Fw = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ww.push({
              tag: "path",
              attributes: ow(ow({}, Uw), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Dw = ow(ow({}, Fw), {}, {
                attributeName: "opacity"
              }),
              uw = {
                tag: "circle",
                attributes: ow(ow({}, Uw), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Pw || uw.children.push({
              tag: "animate",
              attributes: ow(ow({}, Fw), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: ow(ow({}, Dw), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ww.push(uw), ww.push({
              tag: "path",
              attributes: ow(ow({}, Uw), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Pw ? [] : [{
                tag: "animate",
                attributes: ow(ow({}, Dw), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Pw || ww.push({
              tag: "path",
              attributes: ow(ow({}, Uw), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: ow(ow({}, Dw), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: ww
            }
          }
        }
      };
    ! function(ww, Pw) {
      var Uw = Pw.mixoutsTo;
      CU = ww, yU = {}, Object.keys(RU).forEach((function(ww) {
        -1 === OU.indexOf(ww) && delete RU[ww]
      })), CU.forEach((function(ww) {
        var Pw = ww.mixout ? ww.mixout() : {};
        if (Object.keys(Pw).forEach((function(ww) {
            "function" === typeof Pw[ww] && (Uw[ww] = Pw[ww]), "object" === ew(Pw[ww]) && Object.keys(Pw[ww]).forEach((function(Fw) {
              Uw[ww] || (Uw[ww] = {}), Uw[ww][Fw] = Pw[ww][Fw]
            }))
          })), ww.hooks) {
          var Fw = ww.hooks();
          Object.keys(Fw).forEach((function(ww) {
            yU[ww] || (yU[ww] = []), yU[ww].push(Fw[ww])
          }))
        }
        ww.provides && ww.provides(RU)
      }))
    }([FU, zF, YF, SF, iF, VF, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              sF(), rF = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            lF(cU("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            AF && AF.disconnect()
          },
          watch: function(ww) {
            var Pw = ww.observeMutationsRoot;
            rF ? aF() : lF(cU("mutationObserverCallbacks", {
              observeMutationsRoot: Pw
            }))
          }
        }
      }
    }, XF, wD, PD, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ww, Pw) {
            var Uw = Pw.getAttribute("data-fa-symbol"),
              Fw = null !== Uw && ("" === Uw || Uw);
            return ww.symbol = Fw, ww
          }
        }
      }
    }], {
      mixoutsTo: XU
    });
    var UD = XU.noAuto,
      FD = XU.config,
      DD = XU.library,
      uD = XU.dom,
      jD = XU.parse,
      pD = XU.findIconDefinition,
      oD = XU.toHtml,
      LD = XU.icon,
      KD = XU.layer,
      tD = XU.text,
      eD = XU.counter
  },
  9825: ww => {
    ww.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);