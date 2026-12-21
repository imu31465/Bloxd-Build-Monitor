/*! For license information please see dgk76.fa-renderer.a3d9af8f.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  10310: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      FontAwesomeIcon: () => nk
    });
    var rk = jk(10302),
      Yk = jk(7994),
      Qk = jk.n(Yk),
      wk = jk(76);

    function Tk(kk, Rk) {
      (null == Rk || Rk > kk.length) && (Rk = kk.length);
      for (var jk = 0, rk = Array(Rk); jk < Rk; jk++) rk[jk] = kk[jk];
      return rk
    }

    function ck(kk, Rk, jk) {
      return (Rk = function(kk) {
        var Rk = function(kk, Rk) {
          if ("object" != typeof kk || !kk) return kk;
          var jk = kk[Symbol.toPrimitive];
          if (void 0 !== jk) {
            var rk = jk.call(kk, Rk || "default");
            if ("object" != typeof rk) return rk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Rk ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == typeof Rk ? Rk : Rk + ""
      }(Rk)) in kk ? Object.defineProperty(kk, Rk, {
        value: jk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[Rk] = jk, kk
    }

    function yk(kk, Rk) {
      var jk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var rk = Object.getOwnPropertySymbols(kk);
        Rk && (rk = rk.filter((function(Rk) {
          return Object.getOwnPropertyDescriptor(kk, Rk).enumerable
        }))), jk.push.apply(jk, rk)
      }
      return jk
    }

    function Uk(kk) {
      for (var Rk = 1; Rk < arguments.length; Rk++) {
        var jk = null != arguments[Rk] ? arguments[Rk] : {};
        Rk % 2 ? yk(Object(jk), !0).forEach((function(Rk) {
          ck(kk, Rk, jk[Rk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(jk)) : yk(Object(jk)).forEach((function(Rk) {
          Object.defineProperty(kk, Rk, Object.getOwnPropertyDescriptor(jk, Rk))
        }))
      }
      return kk
    }

    function Ak(kk, Rk) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, Rk) {
        var jk = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != jk) {
          var rk, Yk, Qk, wk, Tk = [],
            ck = !0,
            yk = !1;
          try {
            if (Qk = (jk = jk.call(kk)).next, 0 === Rk) {
              if (Object(jk) !== jk) return;
              ck = !1
            } else
              for (; !(ck = (rk = Qk.call(jk)).done) && (Tk.push(rk.value), Tk.length !== Rk); ck = !0);
          } catch (kk) {
            yk = !0, Yk = kk
          } finally {
            try {
              if (!ck && null != jk.return && (wk = jk.return(), Object(wk) !== wk)) return
            } finally {
              if (yk) throw Yk
            }
          }
          return Tk
        }
      }(kk, Rk) || Gk(kk, Rk) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ck(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return Tk(kk)
      }(kk) || function(kk) {
        if ("undefined" != typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || Gk(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ek(kk) {
      return Ek = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Ek(kk)
    }

    function Gk(kk, Rk) {
      if (kk) {
        if ("string" == typeof kk) return Tk(kk, Rk);
        var jk = {}.toString.call(kk).slice(8, -1);
        return "Object" === jk && kk.constructor && (jk = kk.constructor.name), "Map" === jk || "Set" === jk ? Array.from(kk) : "Arguments" === jk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(jk) ? Tk(kk, Rk) : void 0
      }
    }
    var Lk;
    try {
      var Dk = jk(10319);
      Lk = Dk.version
    } catch (ak) {
      Lk = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function bk(kk) {
      var Rk = kk.beat,
        jk = kk.fade,
        rk = kk.beatFade,
        Yk = kk.bounce,
        Qk = kk.shake,
        wk = kk.flash,
        Tk = kk.spin,
        yk = kk.spinPulse,
        Uk = kk.spinReverse,
        Ck = kk.pulse,
        Ek = kk.fixedWidth,
        Gk = kk.inverse,
        Dk = kk.border,
        bk = kk.listItem,
        Bk = kk.flip,
        Ik = kk.size,
        dk = kk.rotation,
        lk = kk.pull,
        Sk = kk.swapOpacity,
        qk = kk.rotateBy,
        nk = kk.widthAuto,
        Kk = function(kk, Rk) {
          for (var jk = Ak(kk.split("-"), 2), rk = jk[0], Yk = jk[1], Qk = Ak(Rk.split("-"), 2), wk = Qk[0], Tk = Qk[1], ck = rk.split("."), yk = wk.split("."), Uk = 0; Uk < Math.max(ck.length, yk.length); Uk++) {
            var Ck = ck[Uk] || "0",
              Ek = yk[Uk] || "0",
              Gk = parseInt(Ck, 10),
              Lk = parseInt(Ek, 10);
            if (Gk !== Lk) return Gk > Lk
          }
          for (var Dk = 0; Dk < Math.max(ck.length, yk.length); Dk++) {
            var bk = ck[Dk] || "0",
              Bk = yk[Dk] || "0";
            if (bk !== Bk && bk.length !== Bk.length) return bk.length < Bk.length
          }
          return !(Yk && !Tk)
        }(Lk, "7.0.0"),
        ak = ck(ck(ck(ck(ck(ck({
          "fa-beat": Rk,
          "fa-fade": jk,
          "fa-beat-fade": rk,
          "fa-bounce": Yk,
          "fa-shake": Qk,
          "fa-flash": wk,
          "fa-spin": Tk,
          "fa-spin-reverse": Uk,
          "fa-spin-pulse": yk,
          "fa-pulse": Ck,
          "fa-fw": Ek,
          "fa-inverse": Gk,
          "fa-border": Dk,
          "fa-li": bk,
          "fa-flip": !0 === Bk,
          "fa-flip-horizontal": "horizontal" === Bk || "both" === Bk,
          "fa-flip-vertical": "vertical" === Bk || "both" === Bk
        }, "fa-".concat(Ik), "undefined" !== typeof Ik && null !== Ik), "fa-rotate-".concat(dk), "undefined" !== typeof dk && null !== dk && 0 !== dk), "fa-pull-".concat(lk), "undefined" !== typeof lk && null !== lk), "fa-swap-opacity", Sk), "fa-rotate-by", Kk && qk), "fa-width-auto", Kk && nk);
      return Object.keys(ak).map((function(kk) {
        return ak[kk] ? kk : null
      })).filter((function(kk) {
        return kk
      }))
    }

    function Bk(kk) {
      return Rk = kk, (Rk -= 0) === Rk ? kk : (kk = kk.replace(/[\-_\s]+(.)?/g, (function(kk, Rk) {
        return Rk ? Rk.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + kk.substr(1);
      var Rk
    }
    var Ik = ["style"];
    var dk = !1;
    try {
      dk = !0
    } catch (ak) {}

    function lk(kk) {
      return kk && "object" === Ek(kk) && kk.prefix && kk.iconName && kk.icon ? kk : rk.parse.icon ? rk.parse.icon(kk) : null === kk ? null : kk && "object" === Ek(kk) && kk.prefix && kk.iconName ? kk : Array.isArray(kk) && 2 === kk.length ? {
        prefix: kk[0],
        iconName: kk[1]
      } : "string" === typeof kk ? {
        prefix: "fas",
        iconName: kk
      } : void 0
    }

    function Sk(kk, Rk) {
      return Array.isArray(Rk) && Rk.length > 0 || !Array.isArray(Rk) && Rk ? ck({}, kk, Rk) : {}
    }
    var qk = {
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
      nk = wk.forwardRef((function(kk, Rk) {
        var jk = Uk(Uk({}, qk), kk),
          Yk = jk.icon,
          Qk = jk.mask,
          wk = jk.symbol,
          Tk = jk.className,
          ck = jk.title,
          yk = jk.titleId,
          Ak = jk.maskId,
          Ek = lk(Yk),
          Gk = Sk("classes", [].concat(Ck(bk(jk)), Ck((Tk || "").split(" ")))),
          Lk = Sk("transform", "string" === typeof jk.transform ? rk.parse.transform(jk.transform) : jk.transform),
          Dk = Sk("mask", lk(Qk)),
          Bk = (0, rk.icon)(Ek, Uk(Uk(Uk(Uk({}, Gk), Lk), Dk), {}, {
            symbol: wk,
            title: ck,
            titleId: yk,
            maskId: Ak
          }));
        if (!Bk) return function() {
          var kk;
          !dk && console && "function" === typeof console.error && (kk = console).error.apply(kk, arguments)
        }("Could not find icon", Ek), null;
        var Ik = Bk.abstract,
          nk = {
            ref: Rk
          };
        return Object.keys(jk).forEach((function(kk) {
          qk.hasOwnProperty(kk) || (nk[kk] = jk[kk])
        })), Kk(Ik[0], nk)
      }));
    nk.displayName = "FontAwesomeIcon", nk.propTypes = {
      beat: Qk().bool,
      border: Qk().bool,
      beatFade: Qk().bool,
      bounce: Qk().bool,
      className: Qk().string,
      fade: Qk().bool,
      flash: Qk().bool,
      mask: Qk().oneOfType([Qk().object, Qk().array, Qk().string]),
      maskId: Qk().string,
      fixedWidth: Qk().bool,
      inverse: Qk().bool,
      flip: Qk().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Qk().oneOfType([Qk().object, Qk().array, Qk().string]),
      listItem: Qk().bool,
      pull: Qk().oneOf(["right", "left"]),
      pulse: Qk().bool,
      rotation: Qk().oneOf([0, 90, 180, 270]),
      rotateBy: Qk().bool,
      shake: Qk().bool,
      size: Qk().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Qk().bool,
      spinPulse: Qk().bool,
      spinReverse: Qk().bool,
      symbol: Qk().oneOfType([Qk().bool, Qk().string]),
      title: Qk().string,
      titleId: Qk().string,
      transform: Qk().oneOfType([Qk().string, Qk().object]),
      swapOpacity: Qk().bool,
      widthAuto: Qk().bool
    };
    var Kk = function kk(Rk, jk) {
      var rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof jk) return jk;
      var Yk = (jk.children || []).map((function(jk) {
          return kk(Rk, jk)
        })),
        Qk = Object.keys(jk.attributes || {}).reduce((function(kk, Rk) {
          var rk = jk.attributes[Rk];
          switch (Rk) {
            case "class":
              kk.attrs.className = rk, delete jk.attributes.class;
              break;
            case "style":
              kk.attrs.style = rk.split(";").map((function(kk) {
                return kk.trim()
              })).filter((function(kk) {
                return kk
              })).reduce((function(kk, Rk) {
                var jk, rk = Rk.indexOf(":"),
                  Yk = Bk(Rk.slice(0, rk)),
                  Qk = Rk.slice(rk + 1).trim();
                return Yk.startsWith("webkit") ? kk[(jk = Yk, jk.charAt(0).toUpperCase() + jk.slice(1))] = Qk : kk[Yk] = Qk, kk
              }), {});
              break;
            default:
              0 === Rk.indexOf("aria-") || 0 === Rk.indexOf("data-") ? kk.attrs[Rk.toLowerCase()] = rk : kk.attrs[Bk(Rk)] = rk
          }
          return kk
        }), {
          attrs: {}
        }),
        wk = rk.style,
        Tk = void 0 === wk ? {} : wk,
        ck = function(kk, Rk) {
          if (null == kk) return {};
          var jk, rk, Yk = function(kk, Rk) {
            if (null == kk) return {};
            var jk = {};
            for (var rk in kk)
              if ({}.hasOwnProperty.call(kk, rk)) {
                if (-1 !== Rk.indexOf(rk)) continue;
                jk[rk] = kk[rk]
              } return jk
          }(kk, Rk);
          if (Object.getOwnPropertySymbols) {
            var Qk = Object.getOwnPropertySymbols(kk);
            for (rk = 0; rk < Qk.length; rk++) jk = Qk[rk], -1 === Rk.indexOf(jk) && {}.propertyIsEnumerable.call(kk, jk) && (Yk[jk] = kk[jk])
          }
          return Yk
        }(rk, Ik);
      return Qk.attrs.style = Uk(Uk({}, Qk.attrs.style), Tk), Rk.apply(void 0, [jk.tag, Uk(Uk({}, Qk.attrs), ck)].concat(Ck(Yk)))
    }.bind(null, wk.createElement)
  },
  8001: (kk, Rk, jk) => {
    var rk = jk(8010);

    function Yk() {}

    function Qk() {}
    Qk.resetWarningCache = Yk, kk.exports = function() {
      function kk(kk, Rk, jk, Yk, Qk, wk) {
        if (wk !== rk) {
          var Tk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Tk.name = "Invariant Violation", Tk
        }
      }

      function Rk() {
        return kk
      }
      kk.isRequired = kk;
      var jk = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: Rk,
        element: kk,
        elementType: kk,
        instanceOf: Rk,
        node: kk,
        objectOf: Rk,
        oneOf: Rk,
        oneOfType: Rk,
        shape: Rk,
        exact: Rk,
        checkPropTypes: Qk,
        resetWarningCache: Yk
      };
      return jk.PropTypes = jk, jk
    }
  },
  7994: (kk, Rk, jk) => {
    kk.exports = jk(8001)()
  },
  8010: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10302: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      (null == Rk || Rk > kk.length) && (Rk = kk.length);
      for (var jk = 0, rk = Array(Rk); jk < Rk; jk++) rk[jk] = kk[jk];
      return rk
    }

    function Yk(kk, Rk) {
      for (var jk = 0; jk < Rk.length; jk++) {
        var rk = Rk[jk];
        rk.enumerable = rk.enumerable || !1, rk.configurable = !0, "value" in rk && (rk.writable = !0), Object.defineProperty(kk, Ak(rk.key), rk)
      }
    }

    function Qk(kk, Rk) {
      var jk = "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
      if (!jk) {
        if (Array.isArray(kk) || (jk = Ek(kk)) || Rk && kk && "number" == typeof kk.length) {
          jk && (kk = jk);
          var rk = 0,
            Yk = function() {};
          return {
            s: Yk,
            n: function() {
              return rk >= kk.length ? {
                done: !0
              } : {
                done: !1,
                value: kk[rk++]
              }
            },
            e: function(kk) {
              throw kk
            },
            f: Yk
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Qk, wk = !0,
        Tk = !1;
      return {
        s: function() {
          jk = jk.call(kk)
        },
        n: function() {
          var kk = jk.next();
          return wk = kk.done, kk
        },
        e: function(kk) {
          Tk = !0, Qk = kk
        },
        f: function() {
          try {
            wk || null == jk.return || jk.return()
          } finally {
            if (Tk) throw Qk
          }
        }
      }
    }

    function wk(kk, Rk, jk) {
      return (Rk = Ak(Rk)) in kk ? Object.defineProperty(kk, Rk, {
        value: jk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[Rk] = jk, kk
    }

    function Tk(kk, Rk) {
      var jk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var rk = Object.getOwnPropertySymbols(kk);
        Rk && (rk = rk.filter((function(Rk) {
          return Object.getOwnPropertyDescriptor(kk, Rk).enumerable
        }))), jk.push.apply(jk, rk)
      }
      return jk
    }

    function ck(kk) {
      for (var Rk = 1; Rk < arguments.length; Rk++) {
        var jk = null != arguments[Rk] ? arguments[Rk] : {};
        Rk % 2 ? Tk(Object(jk), !0).forEach((function(Rk) {
          wk(kk, Rk, jk[Rk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(jk)) : Tk(Object(jk)).forEach((function(Rk) {
          Object.defineProperty(kk, Rk, Object.getOwnPropertyDescriptor(jk, Rk))
        }))
      }
      return kk
    }

    function yk(kk, Rk) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, Rk) {
        var jk = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != jk) {
          var rk, Yk, Qk, wk, Tk = [],
            ck = !0,
            yk = !1;
          try {
            if (Qk = (jk = jk.call(kk)).next, 0 === Rk) {
              if (Object(jk) !== jk) return;
              ck = !1
            } else
              for (; !(ck = (rk = Qk.call(jk)).done) && (Tk.push(rk.value), Tk.length !== Rk); ck = !0);
          } catch (kk) {
            yk = !0, Yk = kk
          } finally {
            try {
              if (!ck && null != jk.return && (wk = jk.return(), Object(wk) !== wk)) return
            } finally {
              if (yk) throw Yk
            }
          }
          return Tk
        }
      }(kk, Rk) || Ek(kk, Rk) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Uk(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return rk(kk)
      }(kk) || function(kk) {
        if ("undefined" != typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || Ek(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ak(kk) {
      var Rk = function(kk, Rk) {
        if ("object" != typeof kk || !kk) return kk;
        var jk = kk[Symbol.toPrimitive];
        if (void 0 !== jk) {
          var rk = jk.call(kk, Rk || "default");
          if ("object" != typeof rk) return rk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Rk ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == typeof Rk ? Rk : Rk + ""
    }

    function Ck(kk) {
      return Ck = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Ck(kk)
    }

    function Ek(kk, Rk) {
      if (kk) {
        if ("string" == typeof kk) return rk(kk, Rk);
        var jk = {}.toString.call(kk).slice(8, -1);
        return "Object" === jk && kk.constructor && (jk = kk.constructor.name), "Map" === jk || "Set" === jk ? Array.from(kk) : "Arguments" === jk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(jk) ? rk(kk, Rk) : void 0
      }
    }
    jk.r(Rk), jk.d(Rk, {
      api: () => Wj,
      config: () => rY,
      counter: () => CY,
      dom: () => QY,
      findIconDefinition: () => TY,
      icon: () => yY,
      layer: () => UY,
      library: () => YY,
      noAuto: () => jY,
      parse: () => wY,
      text: () => AY,
      toHtml: () => cY
    });
    var Gk = function() {},
      Lk = {},
      Dk = {},
      bk = null,
      Bk = {
        mark: Gk,
        measure: Gk
      };
    try {
      "undefined" !== typeof window && (Lk = window), "undefined" !== typeof document && (Dk = document), "undefined" !== typeof MutationObserver && (bk = MutationObserver), "undefined" !== typeof performance && (Bk = performance)
    } catch (uk) {}
    var Ik, dk, lk = (Lk.navigator || {}).userAgent,
      Sk = void 0 === lk ? "" : lk,
      qk = Lk,
      nk = Dk,
      Kk = bk,
      ak = Bk,
      pk = (qk.document, !!nk.documentElement && !!nk.head && "function" === typeof nk.addEventListener && "function" === typeof nk.createElement),
      zk = ~Sk.indexOf("MSIE") || ~Sk.indexOf("Trident/"),
      Fk = {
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
      Hk = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Zk = "classic",
      tk = "duotone",
      Xk = "sharp",
      xk = "sharp-duotone",
      Jk = "chisel",
      Nk = "etch",
      vk = "graphite",
      fk = "jelly",
      ik = "jelly-duo",
      Vk = "jelly-fill",
      sk = "notdog",
      uk = "notdog-duo",
      Pk = "slab",
      mk = "slab-press",
      hk = "thumbprint",
      gk = "utility",
      ek = "utility-duo",
      Wk = "utility-fill",
      Ok = "whiteboard",
      Mk = [Zk, tk, Xk, xk, Jk, Nk, vk, fk, ik, Vk, sk, uk, Pk, mk, hk, gk, ek, Wk, Ok],
      kR = (wk(wk(wk(wk(wk(wk(wk(wk(wk(wk(Ik = {}, Zk, "Classic"), tk, "Duotone"), Xk, "Sharp"), xk, "Sharp Duotone"), Jk, "Chisel"), Nk, "Etch"), vk, "Graphite"), fk, "Jelly"), ik, "Jelly Duo"), Vk, "Jelly Fill"), wk(wk(wk(wk(wk(wk(wk(wk(wk(Ik, sk, "Notdog"), uk, "Notdog Duo"), Pk, "Slab"), mk, "Slab Press"), hk, "Thumbprint"), gk, "Utility"), ek, "Utility Duo"), Wk, "Utility Fill"), Ok, "Whiteboard"), new Map([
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
      RR = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      jR = {
        fak: "kit",
        "fa-kit": "kit"
      },
      rR = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      YR = (wk(wk({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      QR = {
        "kit-duotone": "fakd"
      },
      wR = "duotone-group",
      TR = "swap-opacity",
      cR = "primary",
      yR = "secondary",
      UR = (wk(wk(wk(wk(wk(wk(wk(wk(wk(wk(dk = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), wk(wk(wk(wk(wk(wk(wk(wk(wk(dk, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), wk(wk({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      AR = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      CR = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      ER = CR.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      GR = [].concat(Uk(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", wR, TR, cR, yR]).concat(CR.map((function(kk) {
        return "".concat(kk, "x")
      }))).concat(ER.map((function(kk) {
        return "w-".concat(kk)
      }))),
      LR = "___FONT_AWESOME___",
      DR = "svg-inline--fa",
      bR = "data-fa-i2svg",
      BR = "data-fa-pseudo-element",
      IR = "data-prefix",
      dR = "data-icon",
      lR = "fontawesome-i2svg",
      SR = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      qR = ["::before", "::after", ":before", ":after"],
      nR = function() {
        try {
          return !0
        } catch (kk) {
          return !1
        }
      }();

    function KR(kk) {
      return new Proxy(kk, {
        get: function(kk, Rk) {
          return Rk in kk ? kk[Rk] : kk[Zk]
        }
      })
    }
    var aR = ck({}, Fk);
    aR[Zk] = ck(ck(ck(ck({}, {
      "fa-duotone": "duotone"
    }), Fk[Zk]), jR), rR);
    var pR = KR(aR),
      zR = ck({}, {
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
    zR[Zk] = ck(ck(ck(ck({}, {
      duotone: "fad"
    }), zR[Zk]), YR), QR);
    var FR = KR(zR),
      HR = ck({}, UR);
    HR[Zk] = ck(ck({}, HR[Zk]), {
      fak: "fa-kit"
    });
    var ZR = KR(HR),
      oR = ck({}, {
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
    oR[Zk] = ck(ck({}, oR[Zk]), {
      "fa-kit": "fak"
    });
    KR(oR);
    var tR = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      XR = "fa-layers-text",
      xR = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      JR = (KR(ck({}, {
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
      NR = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      vR = [].concat(Uk(["kit"]), Uk(GR)),
      fR = qk.FontAwesomeConfig || {};
    if (nk && "function" === typeof nk.querySelector) {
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
      ].forEach((function(kk) {
        var Rk = yk(kk, 2),
          jk = Rk[0],
          rk = Rk[1],
          Yk = function(kk) {
            return "" === kk || "false" !== kk && ("true" === kk || kk)
          }(function(kk) {
            var Rk = nk.querySelector("script[" + kk + "]");
            if (Rk) return Rk.getAttribute(kk)
          }(jk));
        void 0 !== Yk && null !== Yk && (fR[rk] = Yk)
      }))
    }
    var iR = {
      styleDefault: "solid",
      familyDefault: Zk,
      cssPrefix: "fa",
      replacementClass: DR,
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
    fR.familyPrefix && (fR.cssPrefix = fR.familyPrefix);
    var VR = ck(ck({}, iR), fR);
    VR.autoReplaceSvg || (VR.observeMutations = !1);
    var sR = {};
    Object.keys(iR).forEach((function(kk) {
      Object.defineProperty(sR, kk, {
        enumerable: !0,
        set: function(Rk) {
          VR[kk] = Rk, uR.forEach((function(kk) {
            return kk(sR)
          }))
        },
        get: function() {
          return VR[kk]
        }
      })
    })), Object.defineProperty(sR, "familyPrefix", {
      enumerable: !0,
      set: function(kk) {
        VR.cssPrefix = kk, uR.forEach((function(kk) {
          return kk(sR)
        }))
      },
      get: function() {
        return VR.cssPrefix
      }
    }), qk.FontAwesomeConfig = sR;
    var uR = [];
    var PR = 16,
      mR = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function hR() {
      for (var kk = 12, Rk = ""; kk-- > 0;) Rk += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Rk
    }

    function gR(kk) {
      for (var Rk = [], jk = (kk || []).length >>> 0; jk--;) Rk[jk] = kk[jk];
      return Rk
    }

    function eR(kk) {
      return kk.classList ? gR(kk.classList) : (kk.getAttribute("class") || "").split(" ").filter((function(kk) {
        return kk
      }))
    }

    function WR(kk) {
      return "".concat(kk).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function OR(kk) {
      return Object.keys(kk || {}).reduce((function(Rk, jk) {
        return Rk + "".concat(jk, ": ").concat(kk[jk].trim(), ";")
      }), "")
    }

    function MR(kk) {
      return kk.size !== mR.size || kk.x !== mR.x || kk.y !== mR.y || kk.rotate !== mR.rotate || kk.flipX || kk.flipY
    }

    function kj() {
      var kk = "fa",
        Rk = DR,
        jk = sR.cssPrefix,
        rk = sR.replacementClass,
        Yk = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (jk !== kk || rk !== Rk) {
        var Qk = new RegExp("\\.".concat(kk, "\\-"), "g"),
          wk = new RegExp("\\--".concat(kk, "\\-"), "g"),
          Tk = new RegExp("\\.".concat(Rk), "g");
        Yk = Yk.replace(Qk, ".".concat(jk, "-")).replace(wk, "--".concat(jk, "-")).replace(Tk, ".".concat(rk))
      }
      return Yk
    }
    var Rj = !1;

    function jj() {
      sR.autoAddCss && !Rj && (! function(kk) {
        if (kk && pk) {
          var Rk = nk.createElement("style");
          Rk.setAttribute("type", "text/css"), Rk.innerHTML = kk;
          for (var jk = nk.head.childNodes, rk = null, Yk = jk.length - 1; Yk > -1; Yk--) {
            var Qk = jk[Yk],
              wk = (Qk.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(wk) > -1 && (rk = Qk)
          }
          nk.head.insertBefore(Rk, rk)
        }
      }(kj()), Rj = !0)
    }
    var rj = {
        mixout: function() {
          return {
            dom: {
              css: kj,
              insertCss: jj
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              jj()
            },
            beforeI2svg: function() {
              jj()
            }
          }
        }
      },
      Yj = qk || {};
    Yj[LR] || (Yj[LR] = {}), Yj[LR].styles || (Yj[LR].styles = {}), Yj[LR].hooks || (Yj[LR].hooks = {}), Yj[LR].shims || (Yj[LR].shims = []);
    var Qj = Yj[LR],
      wj = [],
      Tj = function() {
        nk.removeEventListener("DOMContentLoaded", Tj), cj = 1, wj.map((function(kk) {
          return kk()
        }))
      },
      cj = !1;

    function yj(kk) {
      var Rk = kk.tag,
        jk = kk.attributes,
        rk = void 0 === jk ? {} : jk,
        Yk = kk.children,
        Qk = void 0 === Yk ? [] : Yk;
      return "string" === typeof kk ? WR(kk) : "<".concat(Rk, " ").concat(function(kk) {
        return Object.keys(kk || {}).reduce((function(Rk, jk) {
          return Rk + "".concat(jk, '="').concat(WR(kk[jk]), '" ')
        }), "").trim()
      }(rk), ">").concat(Qk.map(yj).join(""), "</").concat(Rk, ">")
    }

    function Uj(kk, Rk, jk) {
      if (kk && kk[Rk] && kk[Rk][jk]) return {
        prefix: Rk,
        iconName: jk,
        icon: kk[Rk][jk]
      }
    }
    pk && ((cj = (nk.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(nk.readyState)) || nk.addEventListener("DOMContentLoaded", Tj));
    var Aj = function(kk, Rk, jk, rk) {
      var Yk, Qk, wk, Tk = Object.keys(kk),
        ck = Tk.length,
        yk = void 0 !== rk ? function(kk, Rk) {
          return function(jk, rk, Yk, Qk) {
            return kk.call(Rk, jk, rk, Yk, Qk)
          }
        }(Rk, rk) : Rk;
      for (void 0 === jk ? (Yk = 1, wk = kk[Tk[0]]) : (Yk = 0, wk = jk); Yk < ck; Yk++) wk = yk(wk, kk[Qk = Tk[Yk]], Qk, kk);
      return wk
    };

    function Cj(kk) {
      return 1 !== Uk(kk).length ? null : kk.codePointAt(0).toString(16)
    }

    function Ej(kk) {
      return Object.keys(kk).reduce((function(Rk, jk) {
        var rk = kk[jk];
        return !!rk.icon ? Rk[rk.iconName] = rk.icon : Rk[jk] = rk, Rk
      }), {})
    }

    function Gj(kk, Rk) {
      var jk = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        rk = void 0 !== jk && jk,
        Yk = Ej(Rk);
      "function" !== typeof Qj.hooks.addPack || rk ? Qj.styles[kk] = ck(ck({}, Qj.styles[kk] || {}), Yk) : Qj.hooks.addPack(kk, Ej(Rk)), "fas" === kk && Gj("fa", Rk)
    }
    var Lj = Qj.styles,
      Dj = Qj.shims,
      bj = Object.keys(ZR),
      Bj = bj.reduce((function(kk, Rk) {
        return kk[Rk] = Object.keys(ZR[Rk]), kk
      }), {}),
      Ij = null,
      dj = {},
      lj = {},
      Sj = {},
      qj = {},
      nj = {};

    function Kj(kk, Rk) {
      var jk, rk = Rk.split("-"),
        Yk = rk[0],
        Qk = rk.slice(1).join("-");
      return Yk !== kk || "" === Qk || (jk = Qk, ~vR.indexOf(jk)) ? null : Qk
    }
    var aj, pj = function() {
      var kk = function(kk) {
        return Aj(Lj, (function(Rk, jk, rk) {
          return Rk[rk] = Aj(jk, kk, {}), Rk
        }), {})
      };
      dj = kk((function(kk, Rk, jk) {
        (Rk[3] && (kk[Rk[3]] = jk), Rk[2]) && Rk[2].filter((function(kk) {
          return "number" === typeof kk
        })).forEach((function(Rk) {
          kk[Rk.toString(16)] = jk
        }));
        return kk
      })), lj = kk((function(kk, Rk, jk) {
        (kk[jk] = jk, Rk[2]) && Rk[2].filter((function(kk) {
          return "string" === typeof kk
        })).forEach((function(Rk) {
          kk[Rk] = jk
        }));
        return kk
      })), nj = kk((function(kk, Rk, jk) {
        var rk = Rk[2];
        return kk[jk] = jk, rk.forEach((function(Rk) {
          kk[Rk] = jk
        })), kk
      }));
      var Rk = "far" in Lj || sR.autoFetchSvg,
        jk = Aj(Dj, (function(kk, jk) {
          var rk = jk[0],
            Yk = jk[1],
            Qk = jk[2];
          return "far" !== Yk || Rk || (Yk = "fas"), "string" === typeof rk && (kk.names[rk] = {
            prefix: Yk,
            iconName: Qk
          }), "number" === typeof rk && (kk.unicodes[rk.toString(16)] = {
            prefix: Yk,
            iconName: Qk
          }), kk
        }), {
          names: {},
          unicodes: {}
        });
      Sj = jk.names, qj = jk.unicodes, Ij = oj(sR.styleDefault, {
        family: sR.familyDefault
      })
    };

    function zj(kk, Rk) {
      return (dj[kk] || {})[Rk]
    }

    function Fj(kk, Rk) {
      return (nj[kk] || {})[Rk]
    }

    function Hj(kk) {
      return Sj[kk] || {
        prefix: null,
        iconName: null
      }
    }

    function Zj() {
      return Ij
    }
    aj = function(kk) {
      Ij = oj(kk.styleDefault, {
        family: sR.familyDefault
      })
    }, uR.push(aj), pj();

    function oj(kk) {
      var Rk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        jk = void 0 === Rk ? Zk : Rk,
        rk = pR[jk][kk];
      if (jk === tk && !kk) return "fad";
      var Yk = FR[jk][kk] || FR[jk][rk],
        Qk = kk in Qj.styles ? kk : null;
      return Yk || Qk || null
    }

    function tj(kk) {
      return kk.sort().filter((function(kk, Rk, jk) {
        return jk.indexOf(kk) === Rk
      }))
    }
    var Xj = AR.concat(RR);

    function xj(kk) {
      var Rk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        jk = void 0 !== Rk && Rk,
        rk = null,
        Yk = tj(kk.filter((function(kk) {
          return Xj.includes(kk)
        }))),
        Qk = tj(kk.filter((function(kk) {
          return !Xj.includes(kk)
        }))),
        wk = yk(Yk.filter((function(kk) {
          return rk = kk, !Hk.includes(kk)
        })), 1)[0],
        Tk = void 0 === wk ? null : wk,
        Uk = function(kk) {
          var Rk = Zk,
            jk = bj.reduce((function(kk, Rk) {
              return kk[Rk] = "".concat(sR.cssPrefix, "-").concat(Rk), kk
            }), {});
          return Mk.forEach((function(rk) {
            (kk.includes(jk[rk]) || kk.some((function(kk) {
              return Bj[rk].includes(kk)
            }))) && (Rk = rk)
          })), Rk
        }(Yk),
        Ak = ck(ck({}, function(kk) {
          var Rk = [],
            jk = null;
          return kk.forEach((function(kk) {
            var rk = Kj(sR.cssPrefix, kk);
            rk ? jk = rk : kk && Rk.push(kk)
          })), {
            iconName: jk,
            rest: Rk
          }
        }(Qk)), {}, {
          prefix: oj(Tk, {
            family: Uk
          })
        });
      return ck(ck(ck({}, Ak), function(kk) {
        var Rk = kk.values,
          jk = kk.family,
          rk = kk.canonical,
          Yk = kk.givenPrefix,
          Qk = void 0 === Yk ? "" : Yk,
          wk = kk.styles,
          Tk = void 0 === wk ? {} : wk,
          ck = kk.config,
          yk = void 0 === ck ? {} : ck,
          Uk = jk === tk,
          Ak = Rk.includes("fa-duotone") || Rk.includes("fad"),
          Ck = "duotone" === yk.familyDefault,
          Ek = "fad" === rk.prefix || "fa-duotone" === rk.prefix;
        !Uk && (Ak || Ck || Ek) && (rk.prefix = "fad");
        (Rk.includes("fa-brands") || Rk.includes("fab")) && (rk.prefix = "fab");
        if (!rk.prefix && Jj.includes(jk)) {
          if (Object.keys(Tk).find((function(kk) {
              return Nj.includes(kk)
            })) || yk.autoFetchSvg) {
            var Gk = kR.get(jk).defaultShortPrefixId;
            rk.prefix = Gk, rk.iconName = Fj(rk.prefix, rk.iconName) || rk.iconName
          }
        }
        "fa" !== rk.prefix && "fa" !== Qk || (rk.prefix = Zj() || "fas");
        return rk
      }({
        values: kk,
        family: Uk,
        styles: Lj,
        config: sR,
        canonical: Ak,
        givenPrefix: rk
      })), function(kk, Rk, jk) {
        var rk = jk.prefix,
          Yk = jk.iconName;
        if (kk || !rk || !Yk) return {
          prefix: rk,
          iconName: Yk
        };
        var Qk = "fa" === Rk ? Hj(Yk) : {},
          wk = Fj(rk, Yk);
        Yk = Qk.iconName || wk || Yk, "far" !== (rk = Qk.prefix || rk) || Lj.far || !Lj.fas || sR.autoFetchSvg || (rk = "fas");
        return {
          prefix: rk,
          iconName: Yk
        }
      }(jk, rk, Ak))
    }
    var Jj = Mk.filter((function(kk) {
        return kk !== Zk || kk !== tk
      })),
      Nj = Object.keys(UR).filter((function(kk) {
        return kk !== Zk
      })).map((function(kk) {
        return Object.keys(UR[kk])
      })).flat();
    var vj = function() {
        return function(kk, Rk, jk) {
          return Rk && Yk(kk.prototype, Rk), jk && Yk(kk, jk), Object.defineProperty(kk, "prototype", {
            writable: !1
          }), kk
        }((function kk() {
          ! function(kk, Rk) {
            if (!(kk instanceof Rk)) throw new TypeError("Cannot call a class as a function")
          }(this, kk), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var kk = this, Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
            var Yk = jk.reduce(this._pullDefinitions, {});
            Object.keys(Yk).forEach((function(Rk) {
              kk.definitions[Rk] = ck(ck({}, kk.definitions[Rk] || {}), Yk[Rk]), Gj(Rk, Yk[Rk]);
              var jk = ZR[Zk][Rk];
              jk && Gj(jk, Yk[Rk]), pj()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(kk, Rk) {
            var jk = Rk.prefix && Rk.iconName && Rk.icon ? {
              0: Rk
            } : Rk;
            return Object.keys(jk).map((function(Rk) {
              var rk = jk[Rk],
                Yk = rk.prefix,
                Qk = rk.iconName,
                wk = rk.icon,
                Tk = wk[2];
              kk[Yk] || (kk[Yk] = {}), Tk.length > 0 && Tk.forEach((function(Rk) {
                "string" === typeof Rk && (kk[Yk][Rk] = wk)
              })), kk[Yk][Qk] = wk
            })), kk
          }
        }])
      }(),
      fj = [],
      ij = {},
      Vj = {},
      sj = Object.keys(Vj);

    function uj(kk, Rk) {
      for (var jk = arguments.length, rk = new Array(jk > 2 ? jk - 2 : 0), Yk = 2; Yk < jk; Yk++) rk[Yk - 2] = arguments[Yk];
      return (ij[kk] || []).forEach((function(kk) {
        Rk = kk.apply(null, [Rk].concat(rk))
      })), Rk
    }

    function Pj(kk) {
      for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
      (ij[kk] || []).forEach((function(kk) {
        kk.apply(null, jk)
      }))
    }

    function mj() {
      var kk = arguments[0],
        Rk = Array.prototype.slice.call(arguments, 1);
      return Vj[kk] ? Vj[kk].apply(null, Rk) : void 0
    }

    function hj(kk) {
      "fa" === kk.prefix && (kk.prefix = "fas");
      var Rk = kk.iconName,
        jk = kk.prefix || Zj();
      if (Rk) return Rk = Fj(jk, Rk) || Rk, Uj(gj.definitions, jk, Rk) || Uj(Qj.styles, jk, Rk)
    }
    var gj = new vj,
      ej = {
        i2svg: function() {
          var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return pk ? (Pj("beforeI2svg", kk), mj("pseudoElements2svg", kk), mj("i2svg", kk)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var kk, Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jk = Rk.autoReplaceSvgRoot;
          !1 === sR.autoReplaceSvg && (sR.autoReplaceSvg = !0), sR.observeMutations = !0, kk = function() {
            Oj({
              autoReplaceSvgRoot: jk
            }), Pj("watch", Rk)
          }, pk && (cj ? setTimeout(kk, 0) : wj.push(kk))
        }
      },
      Wj = {
        noAuto: function() {
          sR.autoReplaceSvg = !1, sR.observeMutations = !1, Pj("noAuto")
        },
        config: sR,
        dom: ej,
        parse: {
          icon: function(kk) {
            if (null === kk) return null;
            if ("object" === Ck(kk) && kk.prefix && kk.iconName) return {
              prefix: kk.prefix,
              iconName: Fj(kk.prefix, kk.iconName) || kk.iconName
            };
            if (Array.isArray(kk) && 2 === kk.length) {
              var Rk = 0 === kk[1].indexOf("fa-") ? kk[1].slice(3) : kk[1],
                jk = oj(kk[0]);
              return {
                prefix: jk,
                iconName: Fj(jk, Rk) || Rk
              }
            }
            if ("string" === typeof kk && (kk.indexOf("".concat(sR.cssPrefix, "-")) > -1 || kk.match(tR))) {
              var rk = xj(kk.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: rk.prefix || Zj(),
                iconName: Fj(rk.prefix, rk.iconName) || rk.iconName
              }
            }
            if ("string" === typeof kk) {
              var Yk = Zj();
              return {
                prefix: Yk,
                iconName: Fj(Yk, kk) || kk
              }
            }
          }
        },
        library: gj,
        findIconDefinition: hj,
        toHtml: yj
      },
      Oj = function() {
        var kk = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Rk = void 0 === kk ? nk : kk;
        (Object.keys(Qj.styles).length > 0 || sR.autoFetchSvg) && pk && sR.autoReplaceSvg && Wj.dom.i2svg({
          node: Rk
        })
      };

    function Mj(kk, Rk) {
      return Object.defineProperty(kk, "abstract", {
        get: Rk
      }), Object.defineProperty(kk, "html", {
        get: function() {
          return kk.abstract.map((function(kk) {
            return yj(kk)
          }))
        }
      }), Object.defineProperty(kk, "node", {
        get: function() {
          if (pk) {
            var Rk = nk.createElement("div");
            return Rk.innerHTML = kk.html, Rk.children
          }
        }
      }), kk
    }

    function kr(kk) {
      var Rk = kk.icons,
        jk = Rk.main,
        rk = Rk.mask,
        Yk = kk.prefix,
        Qk = kk.iconName,
        wk = kk.transform,
        Tk = kk.symbol,
        yk = kk.maskId,
        Uk = kk.extra,
        Ak = kk.watchable,
        Ck = void 0 !== Ak && Ak,
        Ek = rk.found ? rk : jk,
        Gk = Ek.width,
        Lk = Ek.height,
        Dk = [sR.replacementClass, Qk ? "".concat(sR.cssPrefix, "-").concat(Qk) : ""].filter((function(kk) {
          return -1 === Uk.classes.indexOf(kk)
        })).filter((function(kk) {
          return "" !== kk || !!kk
        })).concat(Uk.classes).join(" "),
        bk = {
          children: [],
          attributes: ck(ck({}, Uk.attributes), {}, {
            "data-prefix": Yk,
            "data-icon": Qk,
            class: Dk,
            role: Uk.attributes.role || "img",
            viewBox: "0 0 ".concat(Gk, " ").concat(Lk)
          })
        };
      (function(kk) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Rk) {
          return Rk in kk
        }))
      })(Uk.attributes) || Uk.attributes["aria-hidden"] || (bk.attributes["aria-hidden"] = "true"), Ck && (bk.attributes[bR] = "");
      var Bk = ck(ck({}, bk), {}, {
          prefix: Yk,
          iconName: Qk,
          main: jk,
          mask: rk,
          maskId: yk,
          transform: wk,
          symbol: Tk,
          styles: ck({}, Uk.styles)
        }),
        Ik = rk.found && jk.found ? mj("generateAbstractMask", Bk) || {
          children: [],
          attributes: {}
        } : mj("generateAbstractIcon", Bk) || {
          children: [],
          attributes: {}
        },
        dk = Ik.children,
        lk = Ik.attributes;
      return Bk.children = dk, Bk.attributes = lk, Tk ? function(kk) {
        var Rk = kk.prefix,
          jk = kk.iconName,
          rk = kk.children,
          Yk = kk.attributes,
          Qk = kk.symbol,
          wk = !0 === Qk ? "".concat(Rk, "-").concat(sR.cssPrefix, "-").concat(jk) : Qk;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: ck(ck({}, Yk), {}, {
              id: wk
            }),
            children: rk
          }]
        }]
      }(Bk) : function(kk) {
        var Rk = kk.children,
          jk = kk.main,
          rk = kk.mask,
          Yk = kk.attributes,
          Qk = kk.styles,
          wk = kk.transform;
        if (MR(wk) && jk.found && !rk.found) {
          var Tk = {
            x: jk.width / jk.height / 2,
            y: .5
          };
          Yk.style = OR(ck(ck({}, Qk), {}, {
            "transform-origin": "".concat(Tk.x + wk.x / 16, "em ").concat(Tk.y + wk.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Yk,
          children: Rk
        }]
      }(Bk)
    }

    function Rr(kk) {
      var Rk = kk.content,
        jk = kk.width,
        rk = kk.height,
        Yk = kk.transform,
        Qk = kk.extra,
        wk = kk.watchable,
        Tk = void 0 !== wk && wk,
        yk = ck(ck({}, Qk.attributes), {}, {
          class: Qk.classes.join(" ")
        });
      Tk && (yk[bR] = "");
      var Uk = ck({}, Qk.styles);
      MR(Yk) && (Uk.transform = function(kk) {
        var Rk = kk.transform,
          jk = kk.width,
          rk = void 0 === jk ? 16 : jk,
          Yk = kk.height,
          Qk = void 0 === Yk ? 16 : Yk,
          wk = kk.startCentered,
          Tk = void 0 !== wk && wk,
          ck = "";
        return ck += Tk && zk ? "translate(".concat(Rk.x / PR - rk / 2, "em, ").concat(Rk.y / PR - Qk / 2, "em) ") : Tk ? "translate(calc(-50% + ".concat(Rk.x / PR, "em), calc(-50% + ").concat(Rk.y / PR, "em)) ") : "translate(".concat(Rk.x / PR, "em, ").concat(Rk.y / PR, "em) "), ck += "scale(".concat(Rk.size / PR * (Rk.flipX ? -1 : 1), ", ").concat(Rk.size / PR * (Rk.flipY ? -1 : 1), ") "), ck + "rotate(".concat(Rk.rotate, "deg) ")
      }({
        transform: Yk,
        startCentered: !0,
        width: jk,
        height: rk
      }), Uk["-webkit-transform"] = Uk.transform);
      var Ak = OR(Uk);
      Ak.length > 0 && (yk.style = Ak);
      var Ck = [];
      return Ck.push({
        tag: "span",
        attributes: yk,
        children: [Rk]
      }), Ck
    }
    var jr = Qj.styles;

    function rr(kk) {
      var Rk = kk[0],
        jk = kk[1],
        rk = yk(kk.slice(4), 1)[0];
      return {
        found: !0,
        width: Rk,
        height: jk,
        icon: Array.isArray(rk) ? {
          tag: "g",
          attributes: {
            class: "".concat(sR.cssPrefix, "-").concat(NR.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(sR.cssPrefix, "-").concat(NR.SECONDARY),
              fill: "currentColor",
              d: rk[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(sR.cssPrefix, "-").concat(NR.PRIMARY),
              fill: "currentColor",
              d: rk[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: rk
          }
        }
      }
    }
    var Yr = {
      found: !1,
      width: 512,
      height: 512
    };

    function Qr(kk, Rk) {
      var jk = Rk;
      return "fa" === Rk && null !== sR.styleDefault && (Rk = Zj()), new Promise((function(rk, Yk) {
        if ("fa" === jk) {
          var Qk = Hj(kk) || {};
          kk = Qk.iconName || kk, Rk = Qk.prefix || Rk
        }
        if (kk && Rk && jr[Rk] && jr[Rk][kk]) return rk(rr(jr[Rk][kk]));
        ! function(kk, Rk) {
          nR || sR.showMissingIcons || !kk || console.error('Icon with name "'.concat(kk, '" and prefix "').concat(Rk, '" is missing.'))
        }(kk, Rk), rk(ck(ck({}, Yr), {}, {
          icon: sR.showMissingIcons && kk && mj("missingIconAbstract") || {}
        }))
      }))
    }
    var wr = function() {},
      Tr = sR.measurePerformance && ak && ak.mark && ak.measure ? ak : {
        mark: wr,
        measure: wr
      },
      cr = 'FA "7.2.0"',
      yr = function(kk) {
        Tr.mark("".concat(cr, " ").concat(kk, " ends")), Tr.measure("".concat(cr, " ").concat(kk), "".concat(cr, " ").concat(kk, " begins"), "".concat(cr, " ").concat(kk, " ends"))
      },
      Ur = function(kk) {
        return Tr.mark("".concat(cr, " ").concat(kk, " begins")),
          function() {
            return yr(kk)
          }
      },
      Ar = function() {};

    function Cr(kk) {
      return "string" === typeof(kk.getAttribute ? kk.getAttribute(bR) : null)
    }

    function Er(kk) {
      return nk.createElementNS("http://www.w3.org/2000/svg", kk)
    }

    function Gr(kk) {
      return nk.createElement(kk)
    }

    function Lr(kk) {
      var Rk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        jk = void 0 === Rk ? "svg" === kk.tag ? Er : Gr : Rk;
      if ("string" === typeof kk) return nk.createTextNode(kk);
      var rk = jk(kk.tag);
      return Object.keys(kk.attributes || []).forEach((function(Rk) {
        rk.setAttribute(Rk, kk.attributes[Rk])
      })), (kk.children || []).forEach((function(kk) {
        rk.appendChild(Lr(kk, {
          ceFn: jk
        }))
      })), rk
    }
    var Dr = {
      replace: function(kk) {
        var Rk = kk[0];
        if (Rk.parentNode)
          if (kk[1].forEach((function(kk) {
              Rk.parentNode.insertBefore(Lr(kk), Rk)
            })), null === Rk.getAttribute(bR) && sR.keepOriginalSource) {
            var jk = nk.createComment(function(kk) {
              var Rk = " ".concat(kk.outerHTML, " ");
              return "".concat(Rk, "Font Awesome fontawesome.com ")
            }(Rk));
            Rk.parentNode.replaceChild(jk, Rk)
          } else Rk.remove()
      },
      nest: function(kk) {
        var Rk = kk[0],
          jk = kk[1];
        if (~eR(Rk).indexOf(sR.replacementClass)) return Dr.replace(kk);
        var rk = new RegExp("".concat(sR.cssPrefix, "-.*"));
        if (delete jk[0].attributes.id, jk[0].attributes.class) {
          var Yk = jk[0].attributes.class.split(" ").reduce((function(kk, Rk) {
            return Rk === sR.replacementClass || Rk.match(rk) ? kk.toSvg.push(Rk) : kk.toNode.push(Rk), kk
          }), {
            toNode: [],
            toSvg: []
          });
          jk[0].attributes.class = Yk.toSvg.join(" "), 0 === Yk.toNode.length ? Rk.removeAttribute("class") : Rk.setAttribute("class", Yk.toNode.join(" "))
        }
        var Qk = jk.map((function(kk) {
          return yj(kk)
        })).join("\n");
        Rk.setAttribute(bR, ""), Rk.innerHTML = Qk
      }
    };

    function br(kk) {
      kk()
    }

    function Br(kk, Rk) {
      var jk = "function" === typeof Rk ? Rk : Ar;
      if (0 === kk.length) jk();
      else {
        var rk = br;
        "async" === sR.mutateApproach && (rk = qk.requestAnimationFrame || br), rk((function() {
          var Rk = !0 === sR.autoReplaceSvg ? Dr.replace : Dr[sR.autoReplaceSvg] || Dr.replace,
            rk = Ur("mutate");
          kk.map(Rk), rk(), jk()
        }))
      }
    }
    var Ir = !1;

    function dr() {
      Ir = !0
    }

    function lr() {
      Ir = !1
    }
    var Sr = null;

    function qr(kk) {
      if (Kk && sR.observeMutations) {
        var Rk = kk.treeCallback,
          jk = void 0 === Rk ? Ar : Rk,
          rk = kk.nodeCallback,
          Yk = void 0 === rk ? Ar : rk,
          Qk = kk.pseudoElementsCallback,
          wk = void 0 === Qk ? Ar : Qk,
          Tk = kk.observeMutationsRoot,
          ck = void 0 === Tk ? nk : Tk;
        Sr = new Kk((function(kk) {
          if (!Ir) {
            var Rk = Zj();
            gR(kk).forEach((function(kk) {
              if ("childList" === kk.type && kk.addedNodes.length > 0 && !Cr(kk.addedNodes[0]) && (sR.searchPseudoElements && wk(kk.target), jk(kk.target)), "attributes" === kk.type && kk.target.parentNode && sR.searchPseudoElements && wk([kk.target], !0), "attributes" === kk.type && Cr(kk.target) && ~JR.indexOf(kk.attributeName))
                if ("class" === kk.attributeName && function(kk) {
                    var Rk = kk.getAttribute ? kk.getAttribute(IR) : null,
                      jk = kk.getAttribute ? kk.getAttribute(dR) : null;
                    return Rk && jk
                  }(kk.target)) {
                  var rk = xj(eR(kk.target)),
                    Qk = rk.prefix,
                    Tk = rk.iconName;
                  kk.target.setAttribute(IR, Qk || Rk), Tk && kk.target.setAttribute(dR, Tk)
                } else(ck = kk.target) && ck.classList && ck.classList.contains && ck.classList.contains(sR.replacementClass) && Yk(kk.target);
              var ck
            }))
          }
        })), pk && Sr.observe(ck, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function nr(kk) {
      var Rk, jk, rk = kk.getAttribute("data-prefix"),
        Yk = kk.getAttribute("data-icon"),
        Qk = void 0 !== kk.innerText ? kk.innerText.trim() : "",
        wk = xj(eR(kk));
      return wk.prefix || (wk.prefix = Zj()), rk && Yk && (wk.prefix = rk, wk.iconName = Yk), wk.iconName && wk.prefix || (wk.prefix && Qk.length > 0 && (wk.iconName = (Rk = wk.prefix, jk = kk.innerText, (lj[Rk] || {})[jk] || zj(wk.prefix, Cj(kk.innerText)))), !wk.iconName && sR.autoFetchSvg && kk.firstChild && kk.firstChild.nodeType === Node.TEXT_NODE && (wk.iconName = kk.firstChild.data)), wk
    }

    function Kr(kk) {
      var Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        jk = nr(kk),
        rk = jk.iconName,
        Yk = jk.prefix,
        Qk = jk.rest,
        wk = function(kk) {
          return gR(kk.attributes).reduce((function(kk, Rk) {
            return "class" !== kk.name && "style" !== kk.name && (kk[Rk.name] = Rk.value), kk
          }), {})
        }(kk),
        Tk = uj("parseNodeAttributes", {}, kk),
        yk = Rk.styleParser ? function(kk) {
          var Rk = kk.getAttribute("style"),
            jk = [];
          return Rk && (jk = Rk.split(";").reduce((function(kk, Rk) {
            var jk = Rk.split(":"),
              rk = jk[0],
              Yk = jk.slice(1);
            return rk && Yk.length > 0 && (kk[rk] = Yk.join(":").trim()), kk
          }), {})), jk
        }(kk) : [];
      return ck({
        iconName: rk,
        prefix: Yk,
        transform: mR,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Qk,
          styles: yk,
          attributes: wk
        }
      }, Tk)
    }
    var ar = Qj.styles;

    function pr(kk) {
      var Rk = "nest" === sR.autoReplaceSvg ? Kr(kk, {
        styleParser: !1
      }) : Kr(kk);
      return ~Rk.extra.classes.indexOf(XR) ? mj("generateLayersText", kk, Rk) : mj("generateSvgReplacementMutation", kk, Rk)
    }

    function zr(kk) {
      var Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!pk) return Promise.resolve();
      var jk = nk.documentElement.classList,
        rk = function(kk) {
          return jk.add("".concat(lR, "-").concat(kk))
        },
        Yk = function(kk) {
          return jk.remove("".concat(lR, "-").concat(kk))
        },
        Qk = sR.autoFetchSvg ? [].concat(Uk(RR), Uk(AR)) : Hk.concat(Object.keys(ar));
      Qk.includes("fa") || Qk.push("fa");
      var wk = [".".concat(XR, ":not([").concat(bR, "])")].concat(Qk.map((function(kk) {
        return ".".concat(kk, ":not([").concat(bR, "])")
      }))).join(", ");
      if (0 === wk.length) return Promise.resolve();
      var Tk = [];
      try {
        Tk = gR(kk.querySelectorAll(wk))
      } catch (Ak) {}
      if (!(Tk.length > 0)) return Promise.resolve();
      rk("pending"), Yk("complete");
      var ck = Ur("onTree"),
        yk = Tk.reduce((function(kk, Rk) {
          try {
            var jk = pr(Rk);
            jk && kk.push(jk)
          } catch (Ak) {
            nR || "MissingIcon" === Ak.name && console.error(Ak)
          }
          return kk
        }), []);
      return new Promise((function(kk, jk) {
        Promise.all(yk).then((function(jk) {
          Br(jk, (function() {
            rk("active"), rk("complete"), Yk("pending"), "function" === typeof Rk && Rk(), ck(), kk()
          }))
        })).catch((function(kk) {
          ck(), jk(kk)
        }))
      }))
    }

    function Fr(kk) {
      var Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      pr(kk).then((function(kk) {
        kk && Br([kk], Rk)
      }))
    }
    var Hr = function(kk) {
        var Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          jk = Rk.transform,
          rk = void 0 === jk ? mR : jk,
          Yk = Rk.symbol,
          Qk = void 0 !== Yk && Yk,
          wk = Rk.mask,
          Tk = void 0 === wk ? null : wk,
          yk = Rk.maskId,
          Uk = void 0 === yk ? null : yk,
          Ak = Rk.classes,
          Ck = void 0 === Ak ? [] : Ak,
          Ek = Rk.attributes,
          Gk = void 0 === Ek ? {} : Ek,
          Lk = Rk.styles,
          Dk = void 0 === Lk ? {} : Lk;
        if (kk) {
          var bk = kk.prefix,
            Bk = kk.iconName,
            Ik = kk.icon;
          return Mj(ck({
            type: "icon"
          }, kk), (function() {
            return Pj("beforeDOMElementCreation", {
              iconDefinition: kk,
              params: Rk
            }), kr({
              icons: {
                main: rr(Ik),
                mask: Tk ? rr(Tk.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: bk,
              iconName: Bk,
              transform: ck(ck({}, mR), rk),
              symbol: Qk,
              maskId: Uk,
              extra: {
                attributes: Gk,
                styles: Dk,
                classes: Ck
              }
            })
          }))
        }
      },
      Zr = {
        mixout: function() {
          return {
            icon: (kk = Hr, function(Rk) {
              var jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                rk = (Rk || {}).icon ? Rk : hj(Rk || {}),
                Yk = jk.mask;
              return Yk && (Yk = (Yk || {}).icon ? Yk : hj(Yk || {})), kk(rk, ck(ck({}, jk), {}, {
                mask: Yk
              }))
            })
          };
          var kk
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(kk) {
              return kk.treeCallback = zr, kk.nodeCallback = Fr, kk
            }
          }
        },
        provides: function(kk) {
          kk.i2svg = function(kk) {
            var Rk = kk.node,
              jk = void 0 === Rk ? nk : Rk,
              rk = kk.callback;
            return zr(jk, void 0 === rk ? function() {} : rk)
          }, kk.generateSvgReplacementMutation = function(kk, Rk) {
            var jk = Rk.iconName,
              rk = Rk.prefix,
              Yk = Rk.transform,
              Qk = Rk.symbol,
              wk = Rk.mask,
              Tk = Rk.maskId,
              ck = Rk.extra;
            return new Promise((function(Rk, Uk) {
              Promise.all([Qr(jk, rk), wk.iconName ? Qr(wk.iconName, wk.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(wk) {
                var Uk = yk(wk, 2),
                  Ak = Uk[0],
                  Ck = Uk[1];
                Rk([kk, kr({
                  icons: {
                    main: Ak,
                    mask: Ck
                  },
                  prefix: rk,
                  iconName: jk,
                  transform: Yk,
                  symbol: Qk,
                  maskId: Tk,
                  extra: ck,
                  watchable: !0
                })])
              })).catch(Uk)
            }))
          }, kk.generateAbstractIcon = function(kk) {
            var Rk, jk = kk.children,
              rk = kk.attributes,
              Yk = kk.main,
              Qk = kk.transform,
              wk = OR(kk.styles);
            return wk.length > 0 && (rk.style = wk), MR(Qk) && (Rk = mj("generateAbstractTransformGrouping", {
              main: Yk,
              transform: Qk,
              containerWidth: Yk.width,
              iconWidth: Yk.width
            })), jk.push(Rk || Yk.icon), {
              children: jk,
              attributes: rk
            }
          }
        }
      },
      or = {
        mixout: function() {
          return {
            layer: function(kk) {
              var Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                jk = Rk.classes,
                rk = void 0 === jk ? [] : jk;
              return Mj({
                type: "layer"
              }, (function() {
                Pj("beforeDOMElementCreation", {
                  assembler: kk,
                  params: Rk
                });
                var jk = [];
                return kk((function(kk) {
                  Array.isArray(kk) ? kk.map((function(kk) {
                    jk = jk.concat(kk.abstract)
                  })) : jk = jk.concat(kk.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(sR.cssPrefix, "-layers")].concat(Uk(rk)).join(" ")
                  },
                  children: jk
                }]
              }))
            }
          }
        }
      },
      tr = {
        mixout: function() {
          return {
            counter: function(kk) {
              var Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                jk = Rk.title,
                rk = void 0 === jk ? null : jk,
                Yk = Rk.classes,
                Qk = void 0 === Yk ? [] : Yk,
                wk = Rk.attributes,
                Tk = void 0 === wk ? {} : wk,
                yk = Rk.styles,
                Ak = void 0 === yk ? {} : yk;
              return Mj({
                type: "counter",
                content: kk
              }, (function() {
                return Pj("beforeDOMElementCreation", {
                    content: kk,
                    params: Rk
                  }),
                  function(kk) {
                    var Rk = kk.content,
                      jk = kk.extra,
                      rk = ck(ck({}, jk.attributes), {}, {
                        class: jk.classes.join(" ")
                      }),
                      Yk = OR(jk.styles);
                    Yk.length > 0 && (rk.style = Yk);
                    var Qk = [];
                    return Qk.push({
                      tag: "span",
                      attributes: rk,
                      children: [Rk]
                    }), Qk
                  }({
                    content: kk.toString(),
                    title: rk,
                    extra: {
                      attributes: Tk,
                      styles: Ak,
                      classes: ["".concat(sR.cssPrefix, "-layers-counter")].concat(Uk(Qk))
                    }
                  })
              }))
            }
          }
        }
      },
      Xr = {
        mixout: function() {
          return {
            text: function(kk) {
              var Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                jk = Rk.transform,
                rk = void 0 === jk ? mR : jk,
                Yk = Rk.classes,
                Qk = void 0 === Yk ? [] : Yk,
                wk = Rk.attributes,
                Tk = void 0 === wk ? {} : wk,
                yk = Rk.styles,
                Ak = void 0 === yk ? {} : yk;
              return Mj({
                type: "text",
                content: kk
              }, (function() {
                return Pj("beforeDOMElementCreation", {
                  content: kk,
                  params: Rk
                }), Rr({
                  content: kk,
                  transform: ck(ck({}, mR), rk),
                  extra: {
                    attributes: Tk,
                    styles: Ak,
                    classes: ["".concat(sR.cssPrefix, "-layers-text")].concat(Uk(Qk))
                  }
                })
              }))
            }
          }
        },
        provides: function(kk) {
          kk.generateLayersText = function(kk, Rk) {
            var jk = Rk.transform,
              rk = Rk.extra,
              Yk = null,
              Qk = null;
            if (zk) {
              var wk = parseInt(getComputedStyle(kk).fontSize, 10),
                Tk = kk.getBoundingClientRect();
              Yk = Tk.width / wk, Qk = Tk.height / wk
            }
            return Promise.resolve([kk, Rr({
              content: kk.innerHTML,
              width: Yk,
              height: Qk,
              transform: jk,
              extra: rk,
              watchable: !0
            })])
          }
        }
      },
      xr = new RegExp('"', "ug"),
      Jr = [1105920, 1112319],
      Nr = ck(ck(ck(ck({}, {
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
      vr = Object.keys(Nr).reduce((function(kk, Rk) {
        return kk[Rk.toLowerCase()] = Nr[Rk], kk
      }), {}),
      fr = Object.keys(vr).reduce((function(kk, Rk) {
        var jk = vr[Rk];
        return kk[Rk] = jk[900] || Uk(Object.entries(jk))[0][1], kk
      }), {});

    function ir(kk, Rk) {
      var jk = "".concat("data-fa-pseudo-element-pending").concat(Rk.replace(":", "-"));
      return new Promise((function(rk, Yk) {
        if (null !== kk.getAttribute(jk)) return rk();
        var Qk = gR(kk.children).filter((function(kk) {
            return kk.getAttribute(BR) === Rk
          }))[0],
          wk = qk.getComputedStyle(kk, Rk),
          Tk = wk.getPropertyValue("font-family"),
          yk = Tk.match(xR),
          Ak = wk.getPropertyValue("font-weight"),
          Ck = wk.getPropertyValue("content");
        if (Qk && !yk) return kk.removeChild(Qk), rk();
        if (yk && "none" !== Ck && "" !== Ck) {
          var Ek = wk.getPropertyValue("content"),
            Gk = function(kk, Rk) {
              var jk = kk.replace(/^['"]|['"]$/g, "").toLowerCase(),
                rk = parseInt(Rk),
                Yk = isNaN(rk) ? "normal" : rk;
              return (vr[jk] || {})[Yk] || fr[jk]
            }(Tk, Ak),
            Lk = function(kk) {
              return Cj(Uk(kk.replace(xr, ""))[0] || "")
            }(Ek),
            Dk = yk[0].startsWith("FontAwesome"),
            bk = function(kk) {
              var Rk = kk.getPropertyValue("font-feature-settings").includes("ss01"),
                jk = kk.getPropertyValue("content").replace(xr, ""),
                rk = jk.codePointAt(0),
                Yk = rk >= Jr[0] && rk <= Jr[1],
                Qk = 2 === jk.length && jk[0] === jk[1];
              return Yk || Qk || Rk
            }(wk),
            Bk = zj(Gk, Lk),
            Ik = Bk;
          if (Dk) {
            var dk = function(kk) {
              var Rk = qj[kk],
                jk = zj("fas", kk);
              return Rk || (jk ? {
                prefix: "fas",
                iconName: jk
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Lk);
            dk.iconName && dk.prefix && (Bk = dk.iconName, Gk = dk.prefix)
          }
          if (!Bk || bk || Qk && Qk.getAttribute(IR) === Gk && Qk.getAttribute(dR) === Ik) rk();
          else {
            kk.setAttribute(jk, Ik), Qk && kk.removeChild(Qk);
            var lk = {
                iconName: null,
                prefix: null,
                transform: mR,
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
              Sk = lk.extra;
            Sk.attributes[BR] = Rk, Qr(Bk, Gk).then((function(Yk) {
              var Qk = kr(ck(ck({}, lk), {}, {
                  icons: {
                    main: Yk,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Gk,
                  iconName: Ik,
                  extra: Sk,
                  watchable: !0
                })),
                wk = nk.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Rk ? kk.insertBefore(wk, kk.firstChild) : kk.appendChild(wk), wk.outerHTML = Qk.map((function(kk) {
                return yj(kk)
              })).join("\n"), kk.removeAttribute(jk), rk()
            })).catch(Yk)
          }
        } else rk()
      }))
    }

    function Vr(kk) {
      return Promise.all([ir(kk, "::before"), ir(kk, "::after")])
    }

    function sr(kk) {
      return kk.parentNode !== document.head && !~SR.indexOf(kk.tagName.toUpperCase()) && !kk.getAttribute(BR) && (!kk.parentNode || "svg" !== kk.parentNode.tagName)
    }
    var ur = function(kk) {
        return !!kk && qR.some((function(Rk) {
          return kk.includes(Rk)
        }))
      },
      Pr = function(kk) {
        if (!kk) return [];
        var Rk = new Set,
          jk = kk.split(/,(?![^()]*\))/).map((function(kk) {
            return kk.trim()
          }));
        jk = jk.flatMap((function(kk) {
          return kk.includes("(") ? kk : kk.split(",").map((function(kk) {
            return kk.trim()
          }))
        }));
        var rk, Yk = Qk(jk);
        try {
          for (Yk.s(); !(rk = Yk.n()).done;) {
            var wk = rk.value;
            if (ur(wk)) {
              var Tk = qR.reduce((function(kk, Rk) {
                return kk.replace(Rk, "")
              }), wk);
              "" !== Tk && "*" !== Tk && Rk.add(Tk)
            }
          }
        } catch (ck) {
          Yk.e(ck)
        } finally {
          Yk.f()
        }
        return Rk
      };

    function mr(kk) {
      if (pk) {
        var Rk;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Rk = kk;
        else if (sR.searchPseudoElementsFullScan) Rk = kk.querySelectorAll("*");
        else {
          var jk, rk = new Set,
            Yk = Qk(document.styleSheets);
          try {
            for (Yk.s(); !(jk = Yk.n()).done;) {
              var wk = jk.value;
              try {
                var Tk, ck = Qk(wk.cssRules);
                try {
                  for (ck.s(); !(Tk = ck.n()).done;) {
                    var yk, Uk = Tk.value,
                      Ak = Qk(Pr(Uk.selectorText));
                    try {
                      for (Ak.s(); !(yk = Ak.n()).done;) {
                        var Ck = yk.value;
                        rk.add(Ck)
                      }
                    } catch (Gk) {
                      Ak.e(Gk)
                    } finally {
                      Ak.f()
                    }
                  }
                } catch (Gk) {
                  ck.e(Gk)
                } finally {
                  ck.f()
                }
              } catch (Lk) {
                sR.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(wk.href, " (").concat(Lk.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Gk) {
            Yk.e(Gk)
          } finally {
            Yk.f()
          }
          if (!rk.size) return;
          var Ek = Array.from(rk).join(", ");
          try {
            Rk = kk.querySelectorAll(Ek)
          } catch (Dk) {}
        }
        return new Promise((function(kk, jk) {
          var rk = gR(Rk).filter(sr).map(Vr),
            Yk = Ur("searchPseudoElements");
          dr(), Promise.all(rk).then((function() {
            Yk(), lr(), kk()
          })).catch((function() {
            Yk(), lr(), jk()
          }))
        }))
      }
    }
    var hr = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(kk) {
              return kk.pseudoElementsCallback = mr, kk
            }
          }
        },
        provides: function(kk) {
          kk.pseudoElements2svg = function(kk) {
            var Rk = kk.node,
              jk = void 0 === Rk ? nk : Rk;
            sR.searchPseudoElements && mr(jk)
          }
        }
      },
      gr = !1,
      er = function(kk) {
        return kk.toLowerCase().split(" ").reduce((function(kk, Rk) {
          var jk = Rk.toLowerCase().split("-"),
            rk = jk[0],
            Yk = jk.slice(1).join("-");
          if (rk && "h" === Yk) return kk.flipX = !0, kk;
          if (rk && "v" === Yk) return kk.flipY = !0, kk;
          if (Yk = parseFloat(Yk), isNaN(Yk)) return kk;
          switch (rk) {
            case "grow":
              kk.size = kk.size + Yk;
              break;
            case "shrink":
              kk.size = kk.size - Yk;
              break;
            case "left":
              kk.x = kk.x - Yk;
              break;
            case "right":
              kk.x = kk.x + Yk;
              break;
            case "up":
              kk.y = kk.y - Yk;
              break;
            case "down":
              kk.y = kk.y + Yk;
              break;
            case "rotate":
              kk.rotate = kk.rotate + Yk
          }
          return kk
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      Wr = {
        mixout: function() {
          return {
            parse: {
              transform: function(kk) {
                return er(kk)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(kk, Rk) {
              var jk = Rk.getAttribute("data-fa-transform");
              return jk && (kk.transform = er(jk)), kk
            }
          }
        },
        provides: function(kk) {
          kk.generateAbstractTransformGrouping = function(kk) {
            var Rk = kk.main,
              jk = kk.transform,
              rk = kk.containerWidth,
              Yk = kk.iconWidth,
              Qk = {
                transform: "translate(".concat(rk / 2, " 256)")
              },
              wk = "translate(".concat(32 * jk.x, ", ").concat(32 * jk.y, ") "),
              Tk = "scale(".concat(jk.size / 16 * (jk.flipX ? -1 : 1), ", ").concat(jk.size / 16 * (jk.flipY ? -1 : 1), ") "),
              yk = "rotate(".concat(jk.rotate, " 0 0)"),
              Uk = {
                outer: Qk,
                inner: {
                  transform: "".concat(wk, " ").concat(Tk, " ").concat(yk)
                },
                path: {
                  transform: "translate(".concat(Yk / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: ck({}, Uk.outer),
              children: [{
                tag: "g",
                attributes: ck({}, Uk.inner),
                children: [{
                  tag: Rk.icon.tag,
                  children: Rk.icon.children,
                  attributes: ck(ck({}, Rk.icon.attributes), Uk.path)
                }]
              }]
            }
          }
        }
      },
      Or = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Mr(kk) {
      var Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return kk.attributes && (kk.attributes.fill || Rk) && (kk.attributes.fill = "black"), kk
    }
    var kY = {
        hooks: function() {
          return {
            parseNodeAttributes: function(kk, Rk) {
              var jk = Rk.getAttribute("data-fa-mask"),
                rk = jk ? xj(jk.split(" ").map((function(kk) {
                  return kk.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return rk.prefix || (rk.prefix = Zj()), kk.mask = rk, kk.maskId = Rk.getAttribute("data-fa-mask-id"), kk
            }
          }
        },
        provides: function(kk) {
          kk.generateAbstractMask = function(kk) {
            var Rk, jk = kk.children,
              rk = kk.attributes,
              Yk = kk.main,
              Qk = kk.mask,
              wk = kk.maskId,
              Tk = kk.transform,
              yk = Yk.width,
              Uk = Yk.icon,
              Ak = Qk.width,
              Ck = Qk.icon,
              Ek = function(kk) {
                var Rk = kk.transform,
                  jk = kk.containerWidth,
                  rk = kk.iconWidth,
                  Yk = {
                    transform: "translate(".concat(jk / 2, " 256)")
                  },
                  Qk = "translate(".concat(32 * Rk.x, ", ").concat(32 * Rk.y, ") "),
                  wk = "scale(".concat(Rk.size / 16 * (Rk.flipX ? -1 : 1), ", ").concat(Rk.size / 16 * (Rk.flipY ? -1 : 1), ") "),
                  Tk = "rotate(".concat(Rk.rotate, " 0 0)");
                return {
                  outer: Yk,
                  inner: {
                    transform: "".concat(Qk, " ").concat(wk, " ").concat(Tk)
                  },
                  path: {
                    transform: "translate(".concat(rk / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Tk,
                containerWidth: Ak,
                iconWidth: yk
              }),
              Gk = {
                tag: "rect",
                attributes: ck(ck({}, Or), {}, {
                  fill: "white"
                })
              },
              Lk = Uk.children ? {
                children: Uk.children.map(Mr)
              } : {},
              Dk = {
                tag: "g",
                attributes: ck({}, Ek.inner),
                children: [Mr(ck({
                  tag: Uk.tag,
                  attributes: ck(ck({}, Uk.attributes), Ek.path)
                }, Lk))]
              },
              bk = {
                tag: "g",
                attributes: ck({}, Ek.outer),
                children: [Dk]
              },
              Bk = "mask-".concat(wk || hR()),
              Ik = "clip-".concat(wk || hR()),
              dk = {
                tag: "mask",
                attributes: ck(ck({}, Or), {}, {
                  id: Bk,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Gk, bk]
              },
              lk = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Ik
                  },
                  children: (Rk = Ck, "g" === Rk.tag ? Rk.children : [Rk])
                }, dk]
              };
            return jk.push(lk, {
              tag: "rect",
              attributes: ck({
                fill: "currentColor",
                "clip-path": "url(#".concat(Ik, ")"),
                mask: "url(#".concat(Bk, ")")
              }, Or)
            }), {
              children: jk,
              attributes: rk
            }
          }
        }
      },
      RY = {
        provides: function(kk) {
          var Rk = !1;
          qk.matchMedia && (Rk = qk.matchMedia("(prefers-reduced-motion: reduce)").matches), kk.missingIconAbstract = function() {
            var kk = [],
              jk = {
                fill: "currentColor"
              },
              rk = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            kk.push({
              tag: "path",
              attributes: ck(ck({}, jk), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Yk = ck(ck({}, rk), {}, {
                attributeName: "opacity"
              }),
              Qk = {
                tag: "circle",
                attributes: ck(ck({}, jk), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Rk || Qk.children.push({
              tag: "animate",
              attributes: ck(ck({}, rk), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: ck(ck({}, Yk), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), kk.push(Qk), kk.push({
              tag: "path",
              attributes: ck(ck({}, jk), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Rk ? [] : [{
                tag: "animate",
                attributes: ck(ck({}, Yk), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Rk || kk.push({
              tag: "path",
              attributes: ck(ck({}, jk), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: ck(ck({}, Yk), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: kk
            }
          }
        }
      };
    ! function(kk, Rk) {
      var jk = Rk.mixoutsTo;
      fj = kk, ij = {}, Object.keys(Vj).forEach((function(kk) {
        -1 === sj.indexOf(kk) && delete Vj[kk]
      })), fj.forEach((function(kk) {
        var Rk = kk.mixout ? kk.mixout() : {};
        if (Object.keys(Rk).forEach((function(kk) {
            "function" === typeof Rk[kk] && (jk[kk] = Rk[kk]), "object" === Ck(Rk[kk]) && Object.keys(Rk[kk]).forEach((function(rk) {
              jk[kk] || (jk[kk] = {}), jk[kk][rk] = Rk[kk][rk]
            }))
          })), kk.hooks) {
          var rk = kk.hooks();
          Object.keys(rk).forEach((function(kk) {
            ij[kk] || (ij[kk] = []), ij[kk].push(rk[kk])
          }))
        }
        kk.provides && kk.provides(Vj)
      }))
    }([rj, Zr, or, tr, Xr, hr, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              dr(), gr = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            qr(uj("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            Sr && Sr.disconnect()
          },
          watch: function(kk) {
            var Rk = kk.observeMutationsRoot;
            gr ? lr() : qr(uj("mutationObserverCallbacks", {
              observeMutationsRoot: Rk
            }))
          }
        }
      }
    }, Wr, kY, RY, {
      hooks: function() {
        return {
          parseNodeAttributes: function(kk, Rk) {
            var jk = Rk.getAttribute("data-fa-symbol"),
              rk = null !== jk && ("" === jk || jk);
            return kk.symbol = rk, kk
          }
        }
      }
    }], {
      mixoutsTo: Wj
    });
    var jY = Wj.noAuto,
      rY = Wj.config,
      YY = Wj.library,
      QY = Wj.dom,
      wY = Wj.parse,
      TY = Wj.findIconDefinition,
      cY = Wj.toHtml,
      yY = Wj.icon,
      UY = Wj.layer,
      AY = Wj.text,
      CY = Wj.counter
  },
  10319: kk => {
    kk.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);